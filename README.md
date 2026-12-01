# Week 10 Demo: Contact Form with Validation

A small practice page for this week's discussion. It shows everything Homework 8 asks for, and the form also works as the JavaScript interaction for your Capstone Draft.

## Today's four ideas

1. **An accessible form.** Every field has a `<label for="...">` that matches its input's `id`, and each input uses the right `type` (`email`, `tel`, `text`).
2. **Catch empty fields.** The `submit` listener calls `event.preventDefault()` so the page doesn't reload, then shows an error on the page (not an `alert()`) under each empty field.
3. **Check the format and clear errors.** The email must contain `@`. Each field has an `input` listener that clears its error as soon as you start fixing it.
4. **Bonus: fetch from a free API.** The "Show me a dog" button uses `fetch()` to get a random dog photo from the [Dog CEO API](https://dog.ceo/dog-api/), with a `response.ok` check and `.catch()` for errors.

## Files

- `index.html`: the form and the dog section
- `style.css`: the styles, including the red border for invalid fields and the focus outline
- `script.js`: the validation code first, then the fetch code at the bottom

## Check your own form

- **Submit empty:** every required field shows an error on the page.
- **Keyboard only:** Tab reaches every field and button, and you can see where the focus is.
- **WAVE:** run the WAVE extension and fix any errors it lists.

This form only checks what was typed. It never sends anything to a server.
