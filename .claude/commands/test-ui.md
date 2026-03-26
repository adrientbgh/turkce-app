Test the Turkish learning app using Playwright MCP.

Target: $ARGUMENTS

Steps:
1. Make sure the dev server is running (npm run dev in web-app, port 3000)
2. Use playwright MCP to open a browser to http://localhost:3000
3. Navigate to the specified page or feature
4. Test the following for each page:
   - Page loads without errors (check console for JS errors)
   - All text is readable (no overflow, no clipping)
   - Navigation works (clicking links/buttons goes to correct routes)
   - Turkish characters render correctly (ç, ğ, ı, ö, ş, ü, İ)
   - Responsive: test at 1440px, 1024px, and 768px widths
   - Dark mode toggle works if available
   - Interactive elements respond to clicks/keyboard
5. Take screenshots at each viewport size
6. Report any visual bugs, broken layouts, or console errors
7. If you find issues, fix them in the code and re-test

For exercise components, also test:
- Submitting correct and incorrect answers
- Score calculation
- Feedback display (correct/wrong states)

For the whiteboard, also test:
- Text input and formatting
- Vocabulary highlighting (select text + click Vocab button)
- Grammar annotation
- Auto-save indicator
