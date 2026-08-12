\# FE-05 Accessible Components — Notes



\## Handmade Components vs shadcn/ui



I built the Disclosure, Tabs, and Modal components from scratch before using shadcn/ui.



\### 1. Focus management



My handmade modal moves focus to the Close button when the dialog opens, but my implementation does not fully trap focus inside the modal.



The WAI-ARIA Dialog pattern requires Tab and Shift+Tab to keep focus within the modal while it is open. shadcn's Dialog implementation provides more complete focus management through its underlying dialog primitives.



\### 2. Focus restoration



My handmade Modal does not remember the element that opened the modal and return focus to that element after closing.



A complete accessible modal should return focus to the triggering element after the dialog closes. This is important for keyboard users because they should not lose their place in the page.



\### 3. Dialog behavior and accessibility details



My handmade Modal implements the basic dialog role, aria-modal, aria-labelledby, Escape-to-close, and a close button.



The shadcn Dialog provides a more complete reusable dialog structure, including trigger, content, title, description, close behavior, and focus management.



\### 4. Tabs keyboard behavior



My handmade Tabs implements ArrowLeft, ArrowRight, Home, and End keyboard navigation and uses roving tabindex.



The shadcn Tabs implementation provides a reusable tabs system with the required tab, tablist, and tabpanel relationships and handles the interaction behavior for the component.



\## What I learned



Building the components manually helped me understand that accessibility is not only about adding ARIA attributes. Keyboard interaction, focus management, focus restoration, and correct relationships between controls and content are also important.



Using shadcn/ui afterwards showed me how a reusable component library can handle many of these details while still keeping the component source available for review.## PR Verification



\- Project builds successfully with `npm run build`

\- Accessible Disclosure component implemented

\- Accessible Tabs component implemented

\- Accessible Modal component implemented

\- shadcn/ui Dialog and Tabs components configured

