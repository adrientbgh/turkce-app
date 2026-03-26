Review and improve an AI prompt used in the Turkish learning app.

Prompt to review: $ARGUMENTS

Steps:
1. Find the prompt file in /supabase/functions/_shared/prompts/
2. Review it for clarity, specificity, and Turkish language accuracy
3. Ensure it handles Turkish special characters (ç, ğ, ı, ö, ş, ü, İ) correctly
4. Check that the output format is well-defined JSON that our frontend can parse
5. Test with edge cases (very short lesson, very long lesson, beginner vs advanced content)
6. Optimize for token efficiency (claude-sonnet-4-20250514)
7. Add examples (few-shot) if the current prompt lacks them
8. Update the prompt file with improvements
