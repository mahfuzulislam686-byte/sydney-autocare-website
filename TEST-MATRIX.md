# Test matrix

| Test ID | Area | Steps | Expected result |
|---|---|---|---|
| T01 | Navigation | Open each page and use every nav/footer link | Correct page loads; active page is identified |
| T02 | Responsive | Test 1440, 1024, 768, 390 and 320 CSS px | No horizontal overflow; cards/forms reflow |
| T03 | Mobile menu | At mobile width, open/close menu with keyboard and pointer | Menu toggles; `aria-expanded` updates |
| T04 | Empty form | Submit with all fields blank | Errors display; focus moves to first invalid field |
| T05 | Invalid email | Enter malformed email and submit | Email error appears; request is not saved |
| T06 | Invalid phone | Enter fewer than 8 digits and submit | Phone error appears; request is not saved |
| T07 | Valid form | Enter valid test values and submit | Confirmation appears and demo request is stored locally |
| T08 | Hover/focus | Hover and keyboard-focus CTA buttons | Hover colour changes; focus outline remains visible |
| T09 | Reduced motion | Enable OS reduced-motion preference | Smooth scrolling/transitions are reduced |
| T10 | Console | Inspect browser developer console on all pages | No uncaught JavaScript errors |

Record actual browser/device, date, tester and outcome when completing these tests. The table is a planned test suite, not evidence that tests have already been run.
