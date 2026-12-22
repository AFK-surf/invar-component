"""Compile original, 16-unit construction drawings into one indexed rail stream.

A closed rail records the outside, never the centreline. Open rails denote axes.
The two-byte printable fields encode 1/256 units on the 24-unit rendering grid.
No input artwork, geometry library or network access is required.
"""
from functools import cache
from math import dist, pi
from pathlib import Path
import json
from gen_desktop_icons import read_map
from icon_geom import clockwise_shell
from icon_place import held, placed
from icon_quality import brought, carries, carved, loose, owned

from icon_shards import (
    shard_a_nav_edit,
    shard_b_agent_state_comm,
    shard_c_files_ui_media_type,
    shard_d_dev_workspace,
    shard_e_world,
    shard_f_things,
    shard_g_tools,
    shard_h_life,
    shard_i_signs,
    shard_j_goods,
    shard_k_wild,
    shard_l_joined,
    shard_m_named,
)

SHARDS = (
    shard_a_nav_edit,
    shard_b_agent_state_comm,
    shard_c_files_ui_media_type,
    shard_d_dev_workspace,
    shard_e_world,
    shard_f_things,
    shard_g_tools,
    shard_h_life,
    shard_i_signs,
    shard_j_goods,
    shard_k_wild,
    shard_l_joined,
    shard_m_named,
)

# Objects stand where the eye finds their middle; the generator seats them. The
# signs of the first four files keep the box their neighbours in a toolbar have.
SEATED = SHARDS[4:]

ROOT = Path(__file__).resolve().parents[1]
# Thirteen construction frames. The short edge determines the corner family.
FRAMES = dict(square=(14,14), disc=(14,14), tray=(14,12), strip=(14,10),
              upright=(12,14), narrow=(10,14), triangle=(13,12.4), letter=(11,12),
              arrow=(10,7.5), tick=(10,8), cross=(10,10),
              chevron=(5.5,10), diagonal=(7.5,7.5))
GROUPS = {
    "Navigation": "arrow-down arrow-left arrow-right arrow-up arrow-up-down arrow-up-right chevron-down chevron-left chevron-right chevron-up chevrons-left chevrons-right chevrons-up-down corner-down-left external-link move maximize minimize redo undo refresh rotate-ccw rotate-cw reply sort-asc sort-desc download upload log-in log-out send share arrow-down-left arrow-down-right arrow-up-left chevrons-up chevrons-down corner-up-left corner-up-right shift option".split(),
    "Editing": "check close plus minus more more-horizontal more-vertical menu search search-filled zoom-in zoom-out filter sliders sliders-filled copy clipboard scissors save trash edit pencil pen compose eraser link paperclip pin pin-filled tag bookmark bookmark-filled flag flag-filled heart heart-filled star star-filled thumbs-up thumbs-down grip-vertical delete-left delete-left-filled copy-check link-off pin-off highlighter crop undo-dot check-double list-filter union subtract intersect axis bounding-box pipette funnel".split(),
    "State": "ban loader info info-filled alert-circle alert-circle-filled alert-triangle alert-triangle-filled help-circle check-circle check-circle-filled x-circle plus-circle minus-circle check-square circle circle-filled circle-dot square square-filled stop shield shield-check lock unlock key eye eye-off zap zap-filled gauge activity calendar calendar-filled clock timer history lock-filled shield-filled clock-filled check-square-filled alert-octagon shield-alert status-online status-offline progress-ring square-dot fingerprint scan face-id password calendar-plus calendar-check calendar-minus keyhole".split(),
    "Communication": "user user-filled user-plus users users-filled at-sign chat chat-filled message-square mail mail-filled inbox inbox-filled archive bell bell-filled bell-off phone phone-down video bell-ring mail-open send-filled chat-plus chat-off message-circle message-dots mail-check circle-user square-user user-unassigned smile-plus antenna satellite satellite-dish voicemail".split(),
    "Media": "mic mic-off volume volume-mute languages play play-filled pause pause-filled camera camera-off camera-switch image clapperboard video-off camera-filled music headphones volume-high volume-low rewind fast-forward shuffle repeat skip-forward skip-back rss podcast cast airplay disc waveform subtitles turntable earbuds".split(),
    "Files": "file file-text file-code file-plus folder folder-filled folder-plus home home-filled book-open package database server cloud cloud-upload globe map-pin credit-card printer briefcase library folder-open archive-filled file-filled folder-open-filled package-filled cloud-filled trash-filled tag-filled map route mailbox newspaper id-card presentation sticky-note certificate".split(),
    "Interface": "layout-grid layers layers-filled panel-left panel-right sidebar window table columns rows list monitor laptop smartphone keyboard mouse-pointer command palette sun sun-filled moon moon-filled settings settings-filled layout-grid-filled square-plus sidebar-right split-view sidebar-left panel-top panel-bottom panel-close grid-rows tiles align-horizontal align-vertical battery battery-low plug mouse speaker power toggle cursor-text cursor-click navigation picture-in-picture tablet webcam router hard-drive usb-drive sd-card joystick projector headset remote vr-headset radar drone sim-card ethernet cctv memory graphics-card".split(),
    "Development": "chart-bar chart-line chart-pie hash code terminal bug git-branch git-pull-request git-pr workflow network bot brain cpu wrench puzzle sparkles sparkles-filled wifi bluetooth airdrop git-merge git-commit diff sparkle-wand wifi-off code-xml brackets braces variable merge branch-plus network-off atom".split(),
    "Typography": "doc-bold doc-italic doc-underline doc-strike doc-heading doc-quote doc-checklist doc-list-ordered doc-indent doc-outdent doc-align-start doc-align-centre doc-align-end doc-align-justify doc-type pilcrow superscript subscript".split(),
    "Agent": "status-wait status-alert status-busy status-waiting status-stalled status-done status-done-filled status-updating status-watch status-need status-archive".split(),
    "Workspace": "kanban backlog cycle roadmap milestone triage issue priority-urgent priority-high priority-medium priority-low project workspace team target sprint checkpoint timeline diamond".split(),
    "Commerce": "shopping-bag shopping-cart basket receipt wallet banknote coin coins percent gift store barcode qr-code crown discount stocks safe gavel chart-candles chart-scatter trending-up trending-down gold-bar".split(),
    "Weather": "cloud-rain cloud-snow cloud-lightning cloud-fog cloud-sun wind droplet umbrella thermometer snowflake sunrise rainbow cloud-moon tornado droplets".split(),
    "Nature": "leaf sprout tree pine flower flame mountain waves paw cat fish tulip dog bone mushroom cactus planet volcano butterfly rabbit bear turtle snail palm-tree potted-plant wheat seashell bird duck owl octopus crab whale bee ladybug pig spider log eclipse comet".split(),
    "Food": "coffee drink wine burger pizza apple ice-cream cake cookie utensils soup cocktail beer donut bread cheese cherry carrot popsicle egg bottle watermelon strawberry grapes avocado hot-dog fries taco noodles drumstick candy lollipop cupcake chef-hat pot teapot milk banana lemon corn pepper broccoli pumpkin onion sushi croissant pretzel steak jar chocolate popcorn soda-can pineapple fried-egg onigiri".split(),
    "Travel": "plane car bus train truck bike sailboat rocket compass signpost luggage anchor traffic-light bed tent bank factory taxi tram traffic-cone castle hot-air-balloon fuel road-sign helicopter scooter tractor ship submarine parachute cable-car bridge lighthouse ferris-wheel passport parking campfire wind-turbine car-battery apartment stairs elevator solar-panel utility-pole cooling-tower crane ambulance caravan motorbike ufo steering-wheel fire-hydrant siren windmill bench road street-lamp birdhouse hand-truck forklift fountain".split(),
    "Health": "heart-pulse pill bandage first-aid tooth stethoscope dna accessibility ear hospital skull footprints syringe microscope test-tube virus lungs weight-scale blood-bag".split(),
    "Faces": "smile frown meh laugh wink surprised sleepy angry heart-eyes star-eyes cool tongue masked ghost theater".split(),
    "Play": "trophy medal gamepad dice basketball tennis football dumbbell party soccer golf bowling table-tennis jersey cards cassette chess ticket kite guitar piano drum volleyball dart skateboard whistle spade club balloon piggy-bank boxing-glove baseball billiard-ball shuttlecock hockey kettlebell bow-and-arrow domino spinning-top trumpet laurel punching-bag metronome tetromino ice-skate handcuffs yo-yo".split(),
    "Objects": "light-bulb hourglass alarm-clock watch glasses magnet flask hammer ruler scale armchair lamp tv radio megaphone graduation-cap shirt backpack lifebuoy paint-roller book notebook calculator box-open hanger bricks garage crystal-ball brush bucket ladder flashlight binoculars extinguisher toy-brick candle door service-bell stamp podium abacus shredder ballot".split(),
    "Shapes": "hexagon triangle component vector asterisk infinity sigma pi divide pentagon trapezoid pyramid equal omega radical parentheses angle tally".split(),
    "Tools": "nut screwdriver axe shovel saw sword bomb anvil barrel telescope lantern fan film fence drafting-compass drill pickaxe toolbox tape-measure".split(),
    "Home": "chair fridge washing-machine microwave bathtub shower broom spray-bottle spool sofa mirror sink toilet kettle frying-pan whisk knife iron hair-dryer comb soap toilet-paper toothbrush razor vase blender vacuum oven baby-bottle stroller blinds".split(),
    "Clothes": "bow-tie tie cap top-hat dress pants sock sneaker mitten lipstick diamond-ring gem shorts belt high-heel boot sunglasses cowboy-hat necklace apron".split(),
}
PAIRS = {n[:-7] for group in GROUPS.values() for n in group if n.endswith("-filled")}
# The low digit selects geometry. The next selects the paint operation.
PRIMITIVES = ("Poly", "Cubic", "Arc", "Circle", "Cut")
ROLES = ("shell", "rail", "symbol", "spot", "rim", "axis", "strike", "break", "ring", "inset-mark", "inset-dot", "open-outline-closed-fill")
KINDS = dict(B=("Poly","shell"), L=("Poly","axis"), A=("Poly","rim"),
             G=("Poly","symbol"), S=("Poly","rail"), C=("Circle","shell"),
             D=("Circle","spot"), H=("Circle","shell"), K=("Circle","spot"),
             P=("Cubic","spot"), V=("Cubic","shell"), U=("Cubic","rail"), T=("Cubic","axis"), Q=("Cubic","symbol"), E=("Arc","rail"), Y=("Arc","rail"),
             M=("Arc","shell"), X=("Cut","strike"), Z=("Cut","axis"), J=("Cut","break"),
             # Open cubic centreline. Only the filled silhouette spans its ends.
             F=("Cubic","open-outline-closed-fill"),
             I=("Poly","inset-mark"), O=("Circle","inset-dot"))

# Preserve the original public enumeration and the record order independently
# of the order in which drawings are maintained.
MASTER_ORDER = (
    "home inbox search settings bell folder layers layout-grid compose "
    "trash copy check plus close send paperclip link sliders "
    "filter heart star bookmark eye eye-off bell-off lock unlock "
    "play pause sparkles refresh alert-triangle check-circle arrow-right arrow-left chevron-right "
    "clapperboard briefcase library square-plus sun moon terminal git-branch chevrons-right "
    "arrow-up-right arrow-down chevron-down chevrons-down arrow-down-right chevron-left chevrons-left arrow-down-left arrow-up "
    "chevron-up chevrons-up arrow-up-left chevrons-up-down arrow-up-down corner-down-left corner-up-left corner-up-right external-link "
    "move maximize minimize redo undo reply undo-dot rotate-cw rotate-ccw "
    "sort-asc sort-desc download upload log-in log-out share minus more "
    "more-horizontal more-vertical grip-vertical menu zoom-in zoom-out clipboard scissors save "
    "edit pen pencil highlighter eraser pin tag flag thumbs-up "
    "thumbs-down delete-left copy-check link-off pin-off crop check-double ban info "
    "alert-circle help-circle x-circle plus-circle minus-circle circle circle-dot clock status-alert "
    "status-done status-watch status-online issue target loader status-waiting square stop "
    "check-square shield shield-check shield-alert key zap gauge activity calendar "
    "timer history alert-octagon status-offline user user-plus users team at-sign "
    "chat message-square message-dots chat-plus status-wait status-need chat-off message-circle mail "
    "mail-open mail-check archive status-archive phone video video-off bell-ring mic "
    "mic-off volume volume-low volume-high volume-mute languages camera image music "
    "headphones fast-forward rewind file file-text file-code file-plus folder-plus folder-open "
    "book-open package database server cloud cloud-upload globe map-pin credit-card "
    "printer panel-left panel-right sidebar sidebar-left sidebar-right panel-top panel-bottom panel-close "
    "window columns rows grid-rows table split-view tiles align-horizontal align-vertical "
    "list monitor laptop smartphone keyboard mouse-pointer command palette chart-bar "
    "chart-line chart-pie hash code code-xml brackets braces variable bug "
    "git-pull-request git-pr workflow network network-off bot brain cpu wrench "
    "puzzle wifi wifi-off bluetooth airdrop git-merge git-commit diff sparkle-wand "
    "merge branch-plus doc-bold doc-italic doc-underline doc-strike doc-heading doc-quote doc-checklist "
    "doc-list-ordered doc-indent doc-outdent doc-align-start doc-align-centre doc-align-end doc-align-justify doc-type status-busy "
    "status-stalled status-updating kanban backlog cycle roadmap milestone triage priority-urgent "
    "priority-high priority-medium priority-low project workspace sprint checkpoint timeline "
    "list-filter smile-plus circle-user user-unassigned map diamond progress-ring square-user square-dot route "
    # Added by kind, after the original order.
    "shopping-bag shopping-cart basket receipt wallet banknote coin coins percent gift store barcode qr-code crown cloud-rain cloud-snow cloud-lightning cloud-fog cloud-sun wind droplet umbrella thermometer snowflake sunrise rainbow leaf sprout tree pine flower flame mountain waves paw cat fish coffee drink wine burger pizza apple ice-cream cake cookie utensils soup "
    "plane car bus train truck bike sailboat rocket compass signpost luggage anchor traffic-light bed tent bank factory heart-pulse pill bandage first-aid tooth stethoscope dna accessibility ear smile frown meh laugh wink surprised sleepy angry trophy medal gamepad dice basketball tennis football dumbbell party light-bulb hourglass alarm-clock watch glasses magnet flask hammer ruler scale armchair lamp tv radio megaphone graduation-cap shirt backpack lifebuoy paint-roller book notebook battery battery-low plug mouse speaker fingerprint scan face-id password calendar-plus calendar-check calendar-minus "
    # The second round of kinds.
    "discount stocks cloud-moon tornado droplets tulip dog bone mushroom cactus cocktail beer donut bread cheese cherry carrot popsicle egg bottle "
    "taxi tram traffic-cone castle hot-air-balloon fuel road-sign hospital skull footprints syringe heart-eyes star-eyes cool tongue masked ghost theater soccer golf bowling table-tennis jersey cards cassette chess ticket calculator box-open hanger bricks garage crystal-ball brush bucket ladder flashlight binoculars extinguisher toy-brick candle door service-bell "
    # The third round: desk, workshop, house, then the living half.
    "shuffle repeat skip-forward skip-back power toggle asterisk infinity sigma pi divide cursor-text cursor-click navigation component vector picture-in-picture hexagon triangle nut tablet webcam router hard-drive usb-drive sd-card joystick projector headset remote vr-headset rss mailbox newspaper id-card presentation sticky-note certificate safe gavel "
    "chart-candles chart-scatter trending-up trending-down screwdriver axe shovel saw sword bomb anvil barrel telescope lantern fan film fence chair fridge washing-machine microwave bathtub shower broom spray-bottle lipstick diamond-ring gem spool bow-tie tie cap top-hat dress pants sock sneaker mitten "
    "planet volcano butterfly rabbit bear turtle snail palm-tree potted-plant wheat seashell watermelon strawberry grapes avocado hot-dog fries taco noodles drumstick candy lollipop cupcake chef-hat pot teapot milk helicopter scooter tractor ship submarine parachute cable-car bridge lighthouse ferris-wheel passport parking campfire wind-turbine microscope test-tube virus kite guitar piano drum volleyball dart skateboard whistle spade club balloon piggy-bank "
    # The fourth round: signs and devices, goods, then the wild half.
    "pentagon trapezoid pyramid equal omega radical parentheses angle union subtract intersect drafting-compass pilcrow superscript subscript axis bounding-box funnel tally keyhole stamp pipette podcast antenna radar satellite satellite-dish drone sim-card ethernet cctv cast airplay atom memory disc waveform subtitles voicemail turntable earbuds graphics-card car-battery gold-bar podium abacus shredder ballot apartment stairs elevator solar-panel utility-pole cooling-tower crane "
    "sofa mirror sink toilet kettle frying-pan whisk knife iron hair-dryer comb soap toilet-paper toothbrush razor drill pickaxe toolbox vase blender vacuum oven baby-bottle stroller blinds tape-measure shorts belt high-heel boot sunglasses cowboy-hat necklace boxing-glove apron banana lemon corn pepper broccoli pumpkin onion sushi croissant pretzel steak jar chocolate popcorn soda-can pineapple fried-egg onigiri "
    "bird duck owl octopus crab whale bee ladybug pig spider log eclipse comet ambulance caravan motorbike ufo steering-wheel fire-hydrant siren windmill bench road street-lamp birdhouse hand-truck forklift fountain lungs weight-scale blood-bag baseball billiard-ball shuttlecock hockey kettlebell bow-and-arrow domino spinning-top trumpet laurel punching-bag metronome tetromino ice-skate handcuffs yo-yo "
    # What a call needs, and two signs of the keyboard.
    "camera-off camera-switch phone-down shift option "
).split()


class Side(float):
    """A construction side whose upper corners take a part of the radius.

    `.5` is a tapered object with tight shoulders. `0` welds the top of a body
    straight into the lid above it. In a shard it is written `(side, crown)`.
    """
    def __new__(cls, side, crown):
        assert crown in (0, .5), crown
        value = super().__new__(cls, side)
        value.crown = crown
        return value


def fitted(family):
    return family in ('arrow','tick','cross','chevron','diagonal','letter')


def masters():
    """A fresh record for every drawing. The drawings are cut once."""
    return {name: dict(g) for name,g in _drawn().items()}


@cache
def _drawn():
    art = {}

    def add(name, family, *parts, pivots=(), dx=0, rotation=(), hidden=(), solid=()):
        if name in art or not parts or family not in FRAMES:
            raise ValueError(name)
        # `solid` replaces the parts when the icon is filled. A closed Q in it
        # is a hole of its own shape.
        parts,solid = ([(k,p,Side(*side) if isinstance(side,tuple) else side,pts) for k,p,side,pts in rows]
                       for rows in (parts,solid))
        assert all(k=="B" for k,_,side,_ in parts+solid if isinstance(side,Side)), name
        filled = carved(solid or parts)
        if filled != (solid or parts):
            solid = filled
        parts = held(parts)
        # One hinge holds every part, so an object turns as one piece.
        if len(pivots) == 1:
            pivots = list(pivots)*(1+max(p for _,p,*_ in parts))
        assert {p for _,p,*_ in solid} <= {p for _,p,*_ in parts}, name
        # A sign of lines alone is fitted to the size of its frame; an object keeps the size it is drawn at.
        assert not (shard in SEATED and fitted(family) and all(k in "LSEUT" for k,*_ in parts+solid)), f"{name}: draw it in a square frame"
        drawing = dict(family=family, parts=parts, pivots=pivots, dx=dx, rotation=rotation, hidden=hidden, solid=solid)
        drawing['solid'] = owned(drawing)
        art[name] = placed(drawing) if shard in SEATED or name == "bug" else drawing

    for shard in SHARDS:
        shard.draw(add)
    if art.keys() != set(MASTER_ORDER):
        raise ValueError(art.keys() ^ set(MASTER_ORDER))
    return {name: art[name] for name in MASTER_ORDER}


def names():
    keys=list(masters())
    order=[n for n in keys for n in ([n,n+'-filled'] if n in PAIRS else [n])]
    expected=[n for group in GROUPS.values() for n in group]
    assert sorted(order)==sorted(expected), (set(order)-set(expected),set(expected)-set(order))
    return order

def one(v):
    assert 0<=v<89,v
    return chr(35+v)

def word(v):
    assert 0<=v<89**2,v
    return one(v//89)+one(v%89)

def coord(x):
    return word(round(x*384))

def segment(p, a, b):
    """Distance from a point to a segment."""
    (x,y),(u,v) = a,b
    l = (u-x)**2+(v-y)**2
    t = max(0,min(1,((p[0]-x)*(u-x)+(p[1]-y)*(v-y))/l)) if l else 0
    return dist(p,(x+t*(u-x),y+t*(v-y)))


def interior_run(run, parts):
    """A free mark inside a closed frame can retreat as the stroke grows.

    A divider connected to a wall, a silhouette or a cut keeps its anchors.
    Determine containment on the master, independently of part filters.
    """
    kind, _, _, points = run
    if kind not in "GQSUKHDPLT":
        return False
    if kind in "KHD":
        (x,y),(r,_) = points[:2]
        points = [(x-r,y-r),(x+r,y+r)]
    for shell, _, _, outer in parts:
        # A nominal round cap can touch a 1.5-unit wall up to 2.25
        # units from its outside. Keep those intentional joins attached.
        edge = 2.25 if kind in "GQSULT" else 1.5
        if shell in "CH":
            (x,y),(r,_) = outer[:2]
            outer = [(x-r,y-r),(x+r,y+r)]
            if any(dist((x,y),p) > r-edge for p in points):
                continue
        elif shell not in "BV":
            continue
        elif shell == "B" and any(segment(p,a,b) < edge for p in points
                                  for a,b in zip(outer,outer[1:]+outer[:1])):
            continue
        xs,ys = zip(*outer)
        if all(min(xs)+edge < x < max(xs)-edge and
               min(ys)+edge < y < max(ys)-edge for x,y in points):
            return True
    return False


def dotted_frame(parts):
    """Disjoint clockwise frames followed by dots and straight dividers."""
    frames = []
    for op, _, _, box in parts:
        if op != "B":
            break
        if len(box) != 4:
            return False
        (x,y),_,(u,v),_ = box
        if box != [(x,y),(u,y),(u,v),(x,v)] or min(u-x,v-y) <= 4:
            return False
        if any(x <= c and a <= u and y <= d and b <= v for a,b,c,d in frames):
            return False
        frames.append((x,y,u,v))
    marks = parts[len(frames):]
    return (bool(frames) and any(k=="K" for k,*_ in marks)
            and all(k in "KG" and len(pts)==2 for k,_,_,pts in marks))


def compile_library():
    shared=[row[0] for row in read_map(ROOT/'scripts/desktop_icon_map.txt')]
    keys=names()
    assert set(shared)<=set(keys)
    extra=sorted(set(keys)-set(shared))
    lookup=shared+extra
    blob=''
    offsets={}
    drawings = masters()
    for name,g in drawings.items():
        offsets[name]=len(blob)
        count=1+max(p[1] for p in g['parts'])
        family=g['family']
        # Winding cuts must stay on the same even-odd shape as the shell.
        # A mark that stands beside the plates and not on one is a part like any other.
        grouped=carries(g)
        clipped=any(k=="J" for k,_,_,_ in g['parts'])
        axes=brought(g)
        # Keep dots as true disks on both sides of a travelling cut.
        strike_pair = drawings.get(name+'-off',g)
        struck=any(k in 'XZ' for drawing in (g,strike_pair) for k,_,_,_ in drawing['parts'])
        grouped=grouped and (any(k in 'BCMVHF' for k,_,_,_ in g['parts']) or any(k in 'BCMVHFP' for k,_,_,_ in g['solid']))
        batch=count==1 and not struck and not g['rotation'] and dotted_frame(g['parts'])
        flags=int(family=='square')+2*grouped+4*clipped+8*axes+16*struck+32*batch
        blob+=one(count)+one(len(g['parts'])+len(g['solid']))+one(flags)+coord(g['dx'])
        span=max(FRAMES[family]) if family in ('arrow','tick','cross','chevron','letter') else 10 if family=='diagonal' else 14
        blob+=coord(span/2)+one(sum(1<<part for part in loose(g) if part < 6))
        pivots=g['pivots'] or [(8,8)]*count
        assert len(pivots)==count,f"{name}: {len(pivots)} pivots for {count} parts"
        for i,(x,y) in enumerate(pivots):
            angle=g['rotation'][i] if g['rotation'] else 0.
            blob+=coord(x)+coord(y)+word(round(angle*1024)+4096)
        rows=[(g['parts'],bool(g['solid']),run) for run in g['parts']]+[(g['solid'],2,run) for run in g['solid']]
        for siblings,when,(kind,part,side,pts) in rows:
            primitive,role=KINDS[kind]
            if kind in ('V', 'P'):
                pts = clockwise_shell(pts)
            if kind=='A' and any(r[0]=='J' and r[1]==part for r in g['parts']):
                role='ring'
            if (role=='axis' and primitive!='Cut') or kind=='F' and not side:
                side=0 if fitted(family) else span*.32
            legs = kind=='Y'
            if kind=='F' and (len(pts)<4 or (len(pts)-1)%3 or pts[0]==pts[-1]):
                raise ValueError(f"{name}: expected an open chain of cubic segments")
            if primitive=='Arc':
                assert len(pts)>=3+2*legs and (len(pts)-2*legs)%3==0
            internal=interior_run((kind,part,side,pts),siblings)
            crown = getattr(side,'crown',1)
            legs = legs or crown==.5
            internal = internal or crown==0
            blob+=one(PRIMITIVES.index(primitive)+8*legs+16*(part in g["hidden"])+32*internal)+one(ROLES.index(role)+16*when)+one(part+16*(len(pts)//89))+one(len(pts)%89)+coord(side)
            for i,(x,y) in enumerate(pts):
                if primitive=='Arc' and (i-int(legs))%3==2 and i>=int(legs):
                    blob+=word(round((x/pi+2)*1920))+word(round((y/pi+2)*1920))
                elif primitive=='Cubic':
                    blob+=coord(x+2)+coord(y+2)
                else:
                    blob+=coord(x)+coord(y)
    index=''
    for n in lookup:
        v=0 if n not in keys else 1+offsets[n.removesuffix('-filled')]
        index+=one(v//7921)+word(v%7921)+one(int(n.endswith('-filled')))
    return keys,extra,lookup,index,blob

def source():
    keys,extra,lookup,index,blob=compile_library()
    lines=['// Generated by scripts/gen_invar_icons.py. One rail record per foundation drawing.',
           'pub fn invar_names() -> Array[String] {','  '+json.dumps(keys),'}',
           'fn invar_extra(name : String) -> Int {','  match name {']
    lines.extend(f'    "{n}" => {lookup.index(n)}' for n in extra)
    # An encoded character sequence can look like a mail address in source.
    # Escape the delimiter without changing any decoded byte or offset.
    stream = json.dumps(blob).replace("@", r"\u{40}")
    lines+=['    _ => -1' ,'  }','}',f'fn invar_index() -> String {{ {json.dumps(index)} }}',
            f'fn invar_blob() -> String {{ {stream} }}',f'fn invar_count() -> Int {{ {len(keys)} }}']
    group={n:i for i,g in enumerate(GROUPS.values()) for n in g}
    ids=''.join(one(group[n]) for n in lookup)
    lines+=['pub fn invar_groups() -> Array[String] {','  '+json.dumps(list(GROUPS)),'}',
            'pub fn invar_group(id : Int) -> Int {','  let groups='+json.dumps(ids),
            '  if id<0 || id>=groups.length() { -1 } else { groups[id]-35 }','}']
    return '\n'.join(lines)+'\n'

if __name__=='__main__':
    (ROOT/'packages/desktop_icon_pack/src/data_invar.pion').write_text(source())
