"""What both libraries are held to alike about words, once (called by `check_desktop_arch.py` and `check_mobile_arch.py`).

A word a public component is given is `() -> String`, so it goes on with the language (`WORDS_FOLLOW`), and comes and goes
with what it follows (`WORDS_NONE_ONCE`). An array of data is `() -> Array[T]` alike (`ARRAYS_FOLLOW`). What a component
says of its own is in its library's one table, `words.pion`, in every language it knows (`WORDS_TABLE`).
"""
import re

import check_desktop_layers as cl


def _line_at(text, i):
    return text[:i].count("\n") + 1


# The three rules below are the same for both libraries and written once; what each may leave out is its own list. A list
# holds a name wherever it stands, or one component's own (`Component.param`).
#
# `WORDS_FOLLOW`: what a public component may be given as a plain `String`: what no person reads in it, or what is a
# person's own words, put into it once. All else it shows or says is `() -> String`, so it follows a change of language.
# Held: every public function that is given a `view::View`, and every method of a `*Host`. Not held: what makes one item of
# the data a component is given (`SelectOption::new(value, label)`): its words may be plain, as the array that holds it
# is `() -> Array[T]` and made again with the language. What is given once and kept (a button's `NoticeAction`, a
# palette's `CommandFoot`) says its words as `() -> String` all the same.
WORDS_FOLLOW_NOT_WORDS = {
    "desktop": {
        # (what a thing is known by; where a piece of code stands)
        "id", "key", "flight_id", "FilterMenu.open", "loc",
        # (a glyph's name)
        "control_capsule.lead", "control_capsule.trail", "capsule_at.lead", "capsule_at.trail", "glyph_clear.name", "glyph_ends.name",
        "glyph_leads.name", "glyph_trails.name", "glyph_sides.name", "glyph_shapes_on.name", "glyph_letter_shapes.name", "AnimatedGlyph.name",
        "icon", "trailing_icon", "glyph", "glyphs", "chevron", "Glyph.name", "Input.leading", "Slider.leading", "Slider.trailing",
        # (the caps of a shortcut, a place's decimal point, the faces of a reaction: the same in every language)
        "keys", "chord_sep", "separator", "ReactionBar.choices", "ReactionPicker.choices",
        # (words measured, not shown: how wide they are, what they may ever hold)
        "words_width.text", "code_width.words", "code_widest.lines", "SteadyWords.room",
        # (a person's own words, put into a document or a conversation: theirs from then on)
        "MarkdownEditorHost::new.markdown", "MarkdownEditorHost::new.title", "MarkdownEditorHost::type_in.words",
        "MarkdownEditorHost::suggest.words", "MarkdownEditorHost::pick_person.handle", "OutgoingFlightHost::launch.text",
    },
    "mobile": {
        # (what a thing is known by; where a piece of code stands)
        "id", "loc", "AttachHost::choose.ids", "InlinePhotoGrid.chosen", "NavStack.nav", "WindowedList.place", "MarkdownEditorHost::set_lang.lang",
        "SystemChromeHost::said.payload",
        "StackedMenuHost::push.label",
        # (a glyph's name)
        "icon", "trailing_icon", "active_icon", "Button.turned", "Glyph.name", "glyph_shapes_here.name", "nav_icon_here.name", "Slider.leading",
        "Slider.trailing", "TextField.leading", "SelectField.leading",
        # (a place's decimal point: the same in every language)
        "separator", "NumberPad.mark",
        # (words measured, not shown: how wide they are)
        "words_width.text",
        # (a person's own words, put into a document or a conversation: theirs from then on)
        "MarkdownEditorHost::new.markdown", "MarkdownEditorHost::new.title", "MarkdownEditorHost::type_in.words",
        "MarkdownEditorHost::pick_person.handle", "OutgoingFlightHost::launch.text", "OptionFormHost::show.text",
        "PluginHost::open.query",
    },
}
# `ARRAYS_FOLLOW`: what a public component may be given as an `Array[T]` read once: what belongs to its design, not to its
# data. An array of data is `() -> Array[T]` (or a signal of one), its items made through `follow`.
ARRAYS_FOLLOW_NOT_DATA = {
    "desktop": {
        # (its design: glyphs beside its names, a series' tones, the keys of a shortcut, the parts of a code, where it stops)
        "glyphs", "keys", "mods", "tones", "ChartTooltip.slices", "Segmented.dots", "InputOTP.groups", "entry_words.leaves",
        "ColorPicker.presets", "ReactionBar.choices", "ReactionPicker.choices", "code_widest.lines",
        # (its buttons, each saying its words as `() -> String`)
        "Alert.actions", "Banner.actions", "DataTable.actions", "DialogHost::show.actions", "Drawer.actions", "Item.actions",
        "ShareDialogHost::show.actions", "Sheet.actions", "DatePicker.presets", "DateRangePicker.presets", "Calendar.presets", "RangeCalendar.presets",
        "InputGroup.start", "InputGroup.end",
        # (what moves with it)
        "slid_along.also", "reshape_go.inside", "reshape_go.lines",
        "FilterMenu.open", "ClipTimeline.lanes",
    },
    "mobile": {
        # (its design: where a sheet rests, the ready-made days it offers)
        "detents", "DateSheet.presets",
        # (what a hand has just done, put into it once)
        "AttachHost::choose.ids", "RichComposerHost::open_sketch.strokes", "RichComposerHost::attach_photos.got",
        # (what moves with it)
        "slider_hand.ways", "reshape_go.inside",
    },
}
# `WORDS_NONE_ONCE`: a label out of its holder's line while it says nothing is said one way, `stands_while_said`, in the
# one file of each library that holds it.
WORDS_NONE_STANDS_FILES = {"desktop": {"base.pion"}, "mobile": {"m_follow.pion"}}
WORDS_FOLLOW_COMPONENT_RE = re.compile(r"^pub fn ((?:\w+Host::)?\w+)(?:\[[^\]\n]*\])?\(", re.M)
ARRAYS_FOLLOW_RE = re.compile(r"\bArray\[")
WORDS_FOLLOW_PARAM_RE = re.compile(r"^\s*(\w+)[~?]?\s*:\s*(.+?)\s*$", re.S)
# (a word asked once whether it says anything: `untracked(word) != ""`; a string a signal holds is no word given)
WORDS_NONE_ONCE_RE = re.compile(r'\buntracked\((\w+)\)\s*[!=]=\s*""')
WORDS_NONE_STANDS_RE = re.compile(r'\.over\(\s*(?:view::Live::By\()?\s*fn\(\)\s*\{\s*(\w+)\(\)\s*==\s*""\s*\}')
WORDS_NONE_GIVEN_RE = re.compile(r"\b(\w+)[~?]?\s*:\s*\(\)\s*->\s*String\b")


def _params(text, open_paren_idx):
    """The parameters of the declaration whose `(` stands at `open_paren_idx`, each as written."""
    out, depth, at = [], 0, open_paren_idx + 1
    for j in range(open_paren_idx, len(text)):
        c = text[j]
        if c in "([{":
            depth += 1
        elif c in ")]}":
            depth -= 1
            if depth == 0:
                out.append(text[at:j])
                break
        elif c == "," and depth == 1:
            out.append(text[at:j])
            at = j + 1
    return [p for p in out if p.strip()]


def words_follow_faults(root, side):
    """A word a public component is given is `() -> String` (`WORDS_FOLLOW`), an array of data `() -> Array[T]` (`ARRAYS_FOLLOW`)."""
    faults = []
    for name, rel, path in cl.sources(f"packages/{side}_ui/src", root=root):
        text = cl.read_stripped(path)
        for m in WORDS_FOLLOW_COMPONENT_RE.finditer(text):
            params = _params(text, m.end() - 1)
            if "Host::" not in m.group(1) and not any("view::View" in p.split("->")[0] for p in params):
                continue
            for p in params:
                said = WORDS_FOLLOW_PARAM_RE.match(p.split("=")[0])
                if said is None or "->" in said.group(2):
                    continue
                names = {said.group(1), f"{m.group(1)}.{said.group(1)}"}
                if ARRAYS_FOLLOW_RE.search(said.group(2)) and "Signal[" not in said.group(2) and not names & ARRAYS_FOLLOW_NOT_DATA[side]:
                    faults.append(
                        f"[ARRAYS_FOLLOW] {rel}:{_line_at(text, m.start())}: `{m.group(1)}` takes `{said.group(1)} : {said.group(2)}`, read once; "
                        "an array of data is `() -> Array[T]` (what belongs to the design: `ARRAYS_FOLLOW_NOT_DATA`)"
                    )
                    continue
                if re.search(r"\bString\b", said.group(2)) and not names & WORDS_FOLLOW_NOT_WORDS[side]:
                    faults.append(
                        f"[WORDS_FOLLOW] {rel}:{_line_at(text, m.start())}: `{m.group(1)}` takes `{said.group(1)} : {said.group(2)}`, read once; "
                        "what it shows or says is `() -> String` (what nobody reads: `WORDS_FOLLOW_NOT_WORDS`)"
                    )
        given = set(WORDS_NONE_GIVEN_RE.findall(text))
        said_whole = cl.read_stripped(path, keep_strings=True)
        for m in WORDS_NONE_ONCE_RE.finditer(said_whole):
            if m.group(1) in given:
                faults.append(
                    f"[WORDS_NONE_ONCE] {rel}:{_line_at(said_whole, m.start())}: `{m.group(1)}` asked once whether it says anything; "
                    "a word comes and goes with what it follows (`while_said`, `said_or`)"
                )
        if name not in WORDS_NONE_STANDS_FILES[side]:
            for m in WORDS_NONE_STANDS_RE.finditer(said_whole):
                faults.append(
                    f"[WORDS_NONE_ONCE] {rel}:{_line_at(said_whole, m.start())}: `{m.group(1)}` put out of its line by hand while it says nothing; "
                    "say `stands_while_said(label, words)`"
                )
    return faults


# (English in a literal: a word with a capital, or two words and more, holes and all)
WORDS_TABLE_RE = re.compile(r"^\W*(?:[A-Z][a-z]+|OK\b)|[a-z]{2,} [a-z]{2,}|\x01,? [a-z]{2,}|[A-Za-z]{2,}:? \x01")
WORDS_TABLE_FILE = "words.pion"
# (alike in every language, whole files: a programming language and its keywords, a file format and its tags)
WORDS_TABLE_SAME = {"code_core.pion", "markdown_model.pion", "doc_model.pion", "glyph_svg.pion", "glyph_svg_motion.pion"}
# (a letter that shows a typeface)
WORDS_TABLE_SAMPLES = {"Aa"}
# (a group of words is defined in the table alone)
WORDS_TABLE_GROUP_RE = re.compile(r"^(?:pub )?fn (\w+)::(?:en|zh)\(", re.M)
# (what these make is read by nobody: a row's key, what a maker of an app is told it got wrong)
WORDS_TABLE_UNSAID_FN_RE = re.compile(r"(?:pub )?fn (?:\w+::)?\w+_(?:key|fault)\(")
# (read by nobody, cut out of its line, what else the line says still looked at: a place in the code, a key, an assertion)
WORDS_TABLE_NOT_SAID_RE = re.compile(
    r'\bloc\s*=\s*"[^"]*"|\b(?:debug_assert|abort)\(.*|\bfollow_eq\(.*?-> String \{.*?\}, fn\('
    r'|\bkey\s*[=:]\s*(?:if\b[^"]*"[^"]*"\s*\}\s*else\s*\{\s*)?"[^"]*"'
)


# (the tokens hold measures and names, a colour's or a look's, never a sentence: two words and more, a figure's hole one)
WORDS_TABLE_TOKENS_RE = re.compile(r"(?:[A-Za-z]{2,}|\x01%?),? [a-z]{2,}(?![:\w])")


def words_table_faults(root, side):
    """What a component says of its own is in the one table, `words.pion`, in every language it knows (`WORDS_TABLE`)."""
    faults = []
    for name, rel, path in cl.sources(f"packages/{side}_ui/src", root=root):
        if name == WORDS_TABLE_FILE or name in WORDS_TABLE_SAME:
            continue
        text = cl.read_stripped(path, keep_strings=True)
        unsaid = False
        for m in WORDS_TABLE_GROUP_RE.finditer(text):
            faults.append(f"[WORDS_TABLE] {rel}:{_line_at(text, m.start())}: `{m.group(1)}` says a language here; every group of words is in `words.pion`")
        for lineno, line in enumerate(text.split("\n"), 1):
            if re.match(r"\S", line) and line[0] != "}":
                unsaid = bool(WORDS_TABLE_UNSAID_FN_RE.match(line))
            if unsaid:
                continue
            for lit in re.finditer(r'"((?:[^"\\]|\\.)*)"', WORDS_TABLE_NOT_SAID_RE.sub("", line)):
                if lit.group(1) not in WORDS_TABLE_SAMPLES and WORDS_TABLE_RE.search(re.sub(r"\\\{[^}]*\}", "\x01", lit.group(1))):
                    faults.append(
                        f'[WORDS_TABLE] {rel}:{lineno}: "{lit.group(1)}" said in English alone; what a component says of its own is in '
                        "`words.pion`, in every language it knows (`words_here(v)`)"
                    )
    for name, rel, path in cl.sources(f"packages/{side}_tokens/src", root=root):
        for lineno, line in enumerate(cl.read_stripped(path, keep_strings=True).split("\n"), 1):
            for lit in re.finditer(r'"((?:[^"\\]|\\.)*)"', WORDS_TABLE_NOT_SAID_RE.sub("", line)):
                if WORDS_TABLE_TOKENS_RE.search(re.sub(r"\\\{(?:[^{}]|\{[^}]*\})*\}", "\x01", lit.group(1))):
                    faults.append(
                        f'[WORDS_TABLE] {rel}:{lineno}: "{lit.group(1)}" said by the tokens in English alone; a sentence is in '
                        f"`{side}_ui/src/words.pion`, in every language it knows"
                    )
    return faults


def words_faults(root, side):
    """Every fault about words in the library of `side` (`desktop` or `mobile`)."""
    return words_follow_faults(root, side) + words_table_faults(root, side)
