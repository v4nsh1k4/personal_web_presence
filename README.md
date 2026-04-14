## Group A – A1 (Filterable & Bookmarkable Project Index)

I implemented A1 by storing the active filter tags in a JavaScript array. When a filter button is clicked, I loop through all the project cards and check their `data-tags` using `.some()` to see if they match the selected filters.

I also used `history.pushState` to update the URL with the current filter as a query string, so the filtered view can be bookmarked or shared. When the page loads, I read the URL using `URLSearchParams` and restore the selected filters automatically.

---

## Group B – B2 (Collapsible Timeline with Event Delegation)

I implemented B2 using a single click event listener on the `<ul>` container. When a click happens, I use `event.target.closest('.timeline-item')` to find which timeline item was clicked, no matter which inner element was pressed.

Then I toggle an `expanded` class on that item, which triggers a CSS transition using `max-height` (from 0 to 300px). I also update the `aria-expanded` attribute to keep it accessible.

---

## Typography Choices

I chose **Spectral** for headings because it has a clean serif style that still feels modern and readable. It gives a slightly formal and structured look without being too heavy.

For body text, I used **Roboto Mono** because it has a simple, consistent appearance and is very clear to read. The monospaced style adds a subtle technical feel, and it contrasts nicely with the serif headings without clashing.

---

## Animation Justification

### Hero Entrance

The staggered entrance helps guide the user’s attention, first the greeting, then the name, then the description, and finally the button. It makes it clear what to read first instead of showing everything at once.

### Scroll Reveal

Sections animate in as you scroll down, which makes the page feel more dynamic and less static. It also signals that new content is appearing as you move.

### Micro-interaction (Button Bounce)

The slight bounce effect on buttons makes them feel more interactive and responsive. It gives a sense that the button has some “weight” or movement, which feels better than a flat transition.

---

## Screenshots

1. W3C HTML validation
   <img width="1713" height="527" alt="w3c_html_validation" src="https://github.com/user-attachments/assets/1638272a-ddd5-4c56-84ba-cc18a19a0763" />
  
   
2. Lighthouse audit report
  <img width="806" height="585" alt="lighthouse_audit" src="https://github.com/user-attachments/assets/2e11e16a-13f9-4799-956b-555791569f11" />
  
  
3. WCAG contrast check for the light theme
   <img width="865" height="825" alt="wcag_light" src="https://github.com/user-attachments/assets/b04ec9d5-58a0-43fd-9e1f-31a411cc2b24" />
   
   
4. WCAG contrast check for the dark theme
   <img width="864" height="825" alt="wcag_dark" src="https://github.com/user-attachments/assets/c569d902-fad1-485f-8d89-5f1a228f0828" />
   

---

## Live Deployment

[My IIIT deployment link](https://researchweb.iiit.ac.in/~vanshika.rallapalli/)

The assignment is available [here](https://arihant25.github.io/iss-s26-a2/).
