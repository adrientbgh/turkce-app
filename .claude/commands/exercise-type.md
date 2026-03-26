Create a new exercise type for the Turkish learning app.

Exercise type: $ARGUMENTS

Steps:
1. Define the TypeScript types for this exercise in /shared/types/exercises.ts
2. Create the exercise builder component in web-app (for teacher to create this type)
3. Create the exercise runner component in mobile-app (for student to complete this type)
4. Add the exercise type to the ExerciseRunner switch/map in mobile-app
5. Add a preview component in web-app so teacher can see how it looks on mobile
6. Include proper validation for answers
7. Support AI auto-generation for this exercise type (update the generate-exercises prompt)
8. Add scoring logic
9. Write tests for both builder and runner components
