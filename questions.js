// questions.js
// The 44 questions exactly as printed in the "Slow & Advanced Learner Questionnaire"
// (FEAT, DMIHER, Sawangi (Meghe), Wardha), which is the standard Felder-Soloman
// Index of Learning Styles (ILS) instrument.
//
// Each question has exactly two options: "a" and "b" (no Likert scale - this matches
// the original paired-choice format from the PDF and the Excel scoring sheet).
//
// "dimension" = which of the 4 learning-style scales this question belongs to.
// "optionA" / "optionB" = the exact text of each choice.
// Option "a" always adds 1 point to the FIRST pole of its dimension
// (Active, Sensing, Visual, Sequential) - this matches the official ILS scoring key
// and exactly reproduces the column totals shown in your PDF's Excel sheet
// (e.g. Prajwal Chindhuji Somnathe: Active 11, Sensing 11, Visual 11, Sequential 11 ->
//  all 11 questions of every dimension answered "a").
//
// Note: Q45 in the original PDF is an attendance-marks scale (not a learning-style
// question), so it is intentionally excluded from this 44-item assessment.

const questions = [
  { id: 1, dimension: "Active-Reflective", text: "I understand something better after I", optionA: "try it out.", optionB: "think it through." },
  { id: 2, dimension: "Sensing-Intuitive", text: "I would rather be considered", optionA: "realistic.", optionB: "innovative." },
  { id: 3, dimension: "Visual-Verbal", text: "When I think about what I did yesterday, I am most likely to get", optionA: "a picture.", optionB: "words." },
  { id: 4, dimension: "Sequential-Global", text: "I tend to", optionA: "understand details of a subject but may be fuzzy about its overall structure.", optionB: "understand the overall structure but may be fuzzy about details." },
  { id: 5, dimension: "Active-Reflective", text: "When I am learning something new, it helps me to", optionA: "talk about it.", optionB: "think about it." },
  { id: 6, dimension: "Sensing-Intuitive", text: "If I were a teacher, I would rather teach a course", optionA: "that deals with facts and real-life situations.", optionB: "that deals with ideas and theories." },
  { id: 7, dimension: "Visual-Verbal", text: "I prefer to get new information in", optionA: "pictures, diagrams, graphs, or maps.", optionB: "written directions or verbal information." },
  { id: 8, dimension: "Sequential-Global", text: "Once I understand", optionA: "all the parts, I understand the whole thing.", optionB: "the whole thing, I see how the parts fit." },
  { id: 9, dimension: "Active-Reflective", text: "In a study group working on difficult material, I am more likely to", optionA: "jump in and contribute ideas.", optionB: "sit back and listen." },
  { id: 10, dimension: "Sensing-Intuitive", text: "I find it easier", optionA: "to learn facts.", optionB: "to learn concepts." },
  { id: 11, dimension: "Visual-Verbal", text: "In a book with lots of pictures and charts, I am likely to", optionA: "look over the pictures and charts carefully.", optionB: "focus on the written text." },
  { id: 12, dimension: "Sequential-Global", text: "When I solve math problems", optionA: "I usually work my way to the solutions one step at a time.", optionB: "I often just see the solutions but then have to struggle to figure out the steps to get to them." },
  { id: 13, dimension: "Active-Reflective", text: "In classes I have taken", optionA: "I have usually gotten to know many of the students.", optionB: "I have rarely gotten to know many of the students." },
  { id: 14, dimension: "Sensing-Intuitive", text: "In reading nonfiction, I prefer", optionA: "something that teaches me new facts or tells me how to do something.", optionB: "something that gives me new ideas to think about." },
  { id: 15, dimension: "Visual-Verbal", text: "I like teachers", optionA: "who put a lot of diagrams on the board.", optionB: "who spend a lot of time explaining." },
  { id: 16, dimension: "Sequential-Global", text: "When I'm analyzing a story or a novel", optionA: "I think of the incidents and try to put them together to figure out the themes.", optionB: "I just know what the themes are when I finish reading and then I have to go back and find the incidents that demonstrate them." },
  { id: 17, dimension: "Active-Reflective", text: "When I start a homework problem, I am more likely to", optionA: "start working on the solution immediately.", optionB: "try to fully understand the problem first." },
  { id: 18, dimension: "Sensing-Intuitive", text: "I prefer the idea of", optionA: "certainty.", optionB: "theory." },
  { id: 19, dimension: "Visual-Verbal", text: "I remember best", optionA: "what I see.", optionB: "what I hear." },
  { id: 20, dimension: "Sequential-Global", text: "It is more important to me that an instructor", optionA: "lay out the material in clear sequential steps.", optionB: "give me an overall picture and relate the material to other subjects." },
  { id: 21, dimension: "Active-Reflective", text: "I prefer to study", optionA: "in a study group.", optionB: "alone." },
  { id: 22, dimension: "Sensing-Intuitive", text: "I am more likely to be considered", optionA: "careful about the details of my work.", optionB: "creative about how to do my work." },
  { id: 23, dimension: "Visual-Verbal", text: "When I get directions to a new place, I prefer", optionA: "a map.", optionB: "written directions." },
  { id: 24, dimension: "Sequential-Global", text: "I learn", optionA: "at a fairly regular pace. If I study hard, I'll \"get it.\"", optionB: "in fits and starts. I'll be totally confused and then suddenly it all \"clicks.\"" },
  { id: 25, dimension: "Active-Reflective", text: "I would rather first", optionA: "try things out.", optionB: "think about how I'm going to do it." },
  { id: 26, dimension: "Sensing-Intuitive", text: "When I am reading for enjoyment, I like writers to", optionA: "clearly say what they mean.", optionB: "say things in creative, interesting ways." },
  { id: 27, dimension: "Visual-Verbal", text: "When I see a diagram or sketch in class, I am most likely to remember", optionA: "the picture.", optionB: "what the instructor said about it." },
  { id: 28, dimension: "Sequential-Global", text: "When considering a body of information, I am more likely to", optionA: "focus on details and miss the big picture.", optionB: "try to understand the big picture before getting into the details." },
  { id: 29, dimension: "Active-Reflective", text: "I more easily remember", optionA: "something I have done.", optionB: "something I have thought a lot about." },
  { id: 30, dimension: "Sensing-Intuitive", text: "When I have to perform a task, I prefer to", optionA: "master one way of doing it.", optionB: "come up with new ways of doing it." },
  { id: 31, dimension: "Visual-Verbal", text: "When someone is showing me data, I prefer", optionA: "charts or graphs.", optionB: "text summarizing the results." },
  { id: 32, dimension: "Sequential-Global", text: "When writing a paper, I am more likely to", optionA: "work on (think about or write) the beginning of the paper and progress forward.", optionB: "work on (think about or write) different parts of the paper and then order them." },
  { id: 33, dimension: "Active-Reflective", text: "When I have to work on a group project, I first want to", optionA: "have \"group brainstorming\" where everyone contributes ideas.", optionB: "brainstorm individually and then come together as a group to compare ideas." },
  { id: 34, dimension: "Sensing-Intuitive", text: "I consider it higher praise to call someone", optionA: "sensible.", optionB: "imaginative." },
  { id: 35, dimension: "Visual-Verbal", text: "When I meet people at a party, I am more likely to remember", optionA: "what they looked like.", optionB: "what they said about themselves." },
  { id: 36, dimension: "Sequential-Global", text: "When I am learning a new subject, I prefer to", optionA: "stay focused on that subject, learning as much about it as I can.", optionB: "try to make connections between that subject and related subjects." },
  { id: 37, dimension: "Active-Reflective", text: "I am more likely to be considered", optionA: "outgoing.", optionB: "reserved." },
  { id: 38, dimension: "Sensing-Intuitive", text: "I prefer courses that emphasize", optionA: "concrete material (facts, data).", optionB: "abstract material (concepts, theories)." },
  { id: 39, dimension: "Visual-Verbal", text: "For entertainment, I would rather", optionA: "watch television.", optionB: "read a book." },
  { id: 40, dimension: "Sequential-Global", text: "Some teachers start their lectures with an outline of what they will cover. Such outlines are", optionA: "somewhat helpful to me.", optionB: "very helpful to me." },
  { id: 41, dimension: "Active-Reflective", text: "The idea of doing homework in groups, with one grade for the entire group,", optionA: "appeals to me.", optionB: "does not appeal to me." },
  { id: 42, dimension: "Sensing-Intuitive", text: "When I am doing long calculations,", optionA: "I tend to repeat all my steps and check my work carefully.", optionB: "I find checking my work tiresome and have to force myself to do it." },
  { id: 43, dimension: "Visual-Verbal", text: "I tend to picture places I have been", optionA: "easily and fairly accurately.", optionB: "with difficulty and without much detail." },
  { id: 44, dimension: "Sequential-Global", text: "When solving problems in a group, I would be more likely to", optionA: "think of the steps in the solutions process.", optionB: "think of possible consequences or applications of the solution in a wide range of areas." }
];

module.exports = questions;
