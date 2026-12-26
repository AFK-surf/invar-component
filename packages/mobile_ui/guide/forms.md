# Forms

| What is asked | Where it stands |
|---|---|
| what can hold as it is changed | no form: a row that holds at once (`SettingsPage`), a field that does (`me_field` in `MePage`) |
| one word in passing, such as a new name | an `Alert` with its field |
| a few things that belong together | a sheet: `LoanSheet` in the starter |
| what one came for: signing in, paying | a page of its own: below |
| much, a part at a time | a pushed page for each part, with one thing to press at its foot |

## What the starter's form does

Take `form_loan.pion` as it is, and write your own fields.

- **Its fields are made once, in the store** (`LoanForm::new`), so nothing typed is lost when a call comes or the sheet is swept away. With something unsaved it asks; with nothing it goes.
- **What must be said comes first.** What may be left out stands below, and says so by what it shows: "No date", "0". No stars.
- A new one opens with the keyboard up, and Return goes on to the next field.
- **Nothing is wrong before one has sent it.** Then each field says what to do ("Say who has it.", never "Invalid"), the caret goes to the first, and what was typed stays:
  `LoanForm::save`. The button is never off: a button that is off does not say what is missing.
- **What was booked or bought is seen next**: the sheet closes and the thing's own page opens in the same act, not the old page with a notice over it. One more for a list stays on the list. A day one has to be somewhere is said with its weekday.
- **A sum one agrees to** is made up over its button, a `ValueRow` a line: 2 adults, 1 child, the total last.
- What is usual takes one press (`due_choices`), the calendar is for the other days; whoever is known already is offered under the field (`Store::known_like`).

## Which field

| Asks for | Take |
|---|---|
| a line of words; several | `TextField`; `TextArea` |
| an address, a whole number, a price | a `TextField` with `kind=.Email`, `.Number`, `.Decimal`; `mobile_ui::amount_value(field.text())` is its number, `0.0` for none |
| a password; a code that was sent | `PasswordField`; `OTPField` |
| yes or no | `ToggleRow` |
| one of a few; of two or three words, all in sight | `MenuRow`; `Segmented` |
| one of many | `SelectField`, which opens a `SelectSheet` that can be searched |
| how many, up to ten or so | a `Stepper` in a `SettingRow` that says the number itself: "3 guests" |
| a day; a time; from when to when | `MenuRow` and `DateSheet` as in the starter; `SelectField` and `TimeSheet`; `TimeSpanGroup` |
| pictures, files | `MediaPickerField` |

In a group the fields are `style=.InRow`; standing alone they are as they come. The keyboard only offers its keys: anything can be pasted, so check what was typed, as `worth_typed` does.

## A page that asks a server

```pion
import "mobile_tokens"
import "mobile_ui"
import "signals"
import "ui"
import "view"

///| Signing in. `ask` is given the address and the password; it answers with what is wrong, or `None` once one is in.
pub fn SignInPage(v : view::View, email : ui::Field, password : ui::Field, ask~ : (String, String, (Option[String]) -> Unit) -> Unit) -> Unit {
  let tried = signals::signal(false)
  let asking = signals::signal(false)
  let refused = signals::signal("")
  let bad_email = fn() { !email.text().contains("@") }
  let wrong = fn() { if tried.get() && !bad_email() && password.text() == "" { "Your password is needed too." } else { refused.get() } }
  let send = fn() {
    // (Return may be pressed again while it is asking)
    guard !asking.untracked() else { return }
    tried.set(true)
    refused.set("")
    if signals::untracked(bad_email) {
      email.focus()
    } else if password.text() == "" {
      password.focus()
    } else {
      asking.set(true)
      ask(email.text().trim(), password.text(), fn(answer) {
        asking.set(false)
        refused.set(answer.unwrap_or(""))
      })
    }
  }
  mobile_ui::Screen(v, children=fn(screen) {
    mobile_ui::ScrollColumn(screen, top=mobile_tokens::safe_top, foot=mobile_tokens::safe_bottom, children=fn(page) {
      mobile_ui::Gap(page, step=.X6l)
      mobile_ui::PageInset(page, children=fn(column) {
        mobile_ui::Title(column, text=fn() { "Sign in" })
        mobile_ui::Gap(column, step=.X2l)
        mobile_ui::TextField(column, field=email, placeholder=fn() { "Email" }, kind=.Email, on_submit=fn() { password.focus() }, error=fn() {
          if tried.get() && bad_email() { Some("Write it like name@example.com.") } else { None }
        })
        mobile_ui::Gap(column, step=.Md)
        mobile_ui::PasswordField(column, field=password, placeholder=fn() { "Password" }, on_submit=send)
        column.show(fn() { wrong() != "" }, fn(slot) {
          mobile_ui::Gap(slot, step=.Sm)
          mobile_ui::InlineNotice(slot, text=wrong, tone=.Danger)
        })
        mobile_ui::Gap(column, step=.X2l)
        mobile_ui::Button(column, label=fn() { "Sign in" }, fill=true, loading=fn() { asking.get() }, on_press=send)
      })
    })
  })
}
```
