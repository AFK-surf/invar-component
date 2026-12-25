# Forms: what is asked, checked and sent

**Is it a form?** What holds as it is changed is a setting: `guide pages`. A form asks for something new, or for what has to be checked, and is sent once.

| Asks for | Stands in | In the starter |
|---|---|---|
| up to six things | a dialog | `ask_kit`, `ask_loan`, `ask_person`, `ask_email` |
| more, while the page beside it is still needed | a `Sheet` | |
| what one came for: signing in, applying, paying | a page of its own | below |
| steps, each needing the one before | a `WizardStepper`: its Next sends the step it is on, checked as any form is | |

**Each thing asked is a `Field`** round its control: the label, a line under it where the label does not say enough, and what is wrong with it. The control in it says no
label of its own.

- `required=true`: it is refused while empty. `validate=fn() { … }`: it is refused while that says something. Both speak once the form was sent, and are quiet as
  soon as the value will do. Which control for which value: `guide components`.
- What it says is **what to do**: "Write it like name@example.com", not "Invalid email". It may read other fields too: "Choose a day after it begins".
- `error=` is for what only a server knows. Clear it as the form is sent again.

**The form is sent one way**: by the button at its foot that has no `on_press`, or by Return (in a `Textarea` ⌘ Return); in a dialog or a sheet by its main answer. A field that refuses stops it, says
why and gets the keys, and what was typed stays. So write no check in `on_press`, no signal for "tried", and never a button that is off until all is right: it tells nobody what
is missing.

## On a page

```pion
///| Signing in. `ask` is given the address and the password; it answers with what is wrong, or `None` once one is in.
pub fn SignInPage(page : view::View, ask~ : (String, String, (Option[String]) -> Unit) -> Unit) -> Unit {
  let (email, password) = (ui::Field::new(), ui::Field::new())
  // (one can type at once; asked for as the window is first built, the focus would be lost)
  ui::after(page, 1.0, fn() { email.focus() }) |> ignore
  let asking = signals::signal(false)
  let refused : signals::Signal[Option[String]] = signals::signal(None)
  let send = fn() {
    asking.set(true)
    refused.set(None)
    ask(email.text().trim().to_string(), password.text(), fn(wrong) {
      asking.set(false)
      refused.set(wrong)
    })
  }
  page.fill().center()
  page.box(fn(card) {
    card.width_share(1.0).max_w(desktop_tokens::dialog_most_w).pad(desktop_tokens::sp_24).gap(desktop_tokens::sp_24)
    desktop_ui::Title(card, text=fn() { "Sign in" })
    desktop_ui::Form(card, on_submit=send, disabled=fn() { asking.get() }, footer=fn(foot) {
      desktop_ui::Button(foot, label=fn() { "Sign in" }, loading=fn() { asking.get() })
    }, children=fn(form) {
      desktop_ui::Field(form, label=fn() { "Email" }, required=true, children=fn(c) { desktop_ui::Input(c, field=email) })
      desktop_ui::Field(form, label=fn() { "Password" }, required=true, error=fn() { refused.get() }, children=fn(c) { desktop_ui::PasswordField(c, field=password) })
    })
  })
}
```

What is typed on a page is gone when the page is left, unless its fields are made in the store.

## In a dialog, with a server to ask

Several fields go into a `Form` with no `on_submit`: it lays them out, the dialog sends them. While `loading=` is true the dialog stays:

```pion
///| Asks for a new name. `save` answers with what is wrong, or `None` once it is kept.
pub fn ask_name(dialog : desktop_ui::DialogHost, was : String, save~ : (String, (Option[String]) -> Unit) -> Unit) -> Unit {
  let name = ui::Field::new(text=was)
  let saving = signals::signal(false)
  let refused : signals::Signal[Option[String]] = signals::signal(None)
  let send = fn() {
    saving.set(true)
    refused.set(None)
    save(name.text().trim().to_string(), fn(wrong) {
      saving.set(false)
      refused.set(wrong)
      if wrong is None { dialog.close() }
    })
  }
  dialog.show(title=fn() { "Rename" }, body=fn(v) {
    desktop_ui::Field(v, label=fn() { "Name" }, required=true, error=fn() { refused.get() }, children=fn(c) { desktop_ui::Input(c, field=name) })
  }, actions=[
    desktop_ui::DialogAction::new(fn() { "Cancel" }, on_press=fn() { () }),
    desktop_ui::DialogAction::new(fn() { "Rename" }, kind=.Primary, loading=fn() { saving.get() }, on_press=send),
  ])
}
```

## The words

A label is a noun: "Due back". A placeholder is an example, "Camera C", never the label again. The button says what it does: "Add", "Invite", not "Submit" or "OK".
