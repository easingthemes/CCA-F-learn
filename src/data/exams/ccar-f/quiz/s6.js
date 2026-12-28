export const s6 = {
  id: 's6',
  title: 'Structured Data Extraction',
  shortTitle: 'Data Extraction',
  context:
    'You are building a system that extracts structured data from unstructured documents with Claude. The output is validated with JSON schemas and goes to downstream systems. Accuracy must be high, and the system must handle unusual documents without failing or inventing data.',
  color: '#c2185b',
  questions: [
    {
      id: 1,
      topic: 'Nullable fields against invented values',
      domain: 'd4',
      task: '4.3',
      text: 'Your schema for rental contracts has the required field "deposit_amount" (number). In an audit, 9% of the contracts contain no deposit clause, but the output shows a plausible amount for each of them. Which change addresses the cause?',
      options: [
        {
          letter: 'A',
          text: 'Add "do not invent values" to the prompt and keep the field required.',
        },
        {
          letter: 'B',
          text: 'Make the field nullable, and tell the model to return null when the contract states no deposit.',
        },
        {
          letter: 'C',
          text: 'Run each extraction twice, accept the amount if both results are equal, and send all other contracts to a reviewer.',
        },
        {
          letter: 'D',
          text: 'Set the default value 0 for contracts without a deposit clause.',
        },
      ],
      correct: 'B',
      explanation:
        'A required number forces the model to give a number. If the schema allows null and the prompt says when to use it, the model has a correct answer for missing information.',
      wrongExplanations: {
        A: 'The instruction and the schema contradict each other. The output must still contain a number, so the model has to give one.',
        C: 'Both runs face the same required field. They can invent the same typical amount, for example two monthly rents.',
        D: 'Zero means "the deposit is 0", which is different from "not stated". Downstream systems could not tell the two cases apart.',
      },
    },
    {
      id: 2,
      topic: 'tool_choice "any" for unknown document types',
      domain: 'd4',
      task: '4.3',
      text: 'Your service receives invoices, delivery notes and credit notes in one inbox. You define one extraction tool per type. The type is not known before the call. With tool_choice "auto", Claude sometimes answers with a text about the document instead of calling a tool. According to the exam guide, which setting solves this?',
      options: [
        {
          letter: 'A',
          text: 'Keep "auto" and repeat the request until a tool is called.',
        },
        {
          letter: 'B',
          text: 'Force the invoice tool, because invoices are the most common type, and correct the other documents afterwards.',
        },
        {
          letter: 'C',
          text: 'Set tool_choice to "any", so that Claude must call a tool but can choose which one.',
        },
        {
          letter: 'D',
          text: 'Remove tool_choice and ask for JSON in the prompt.',
        },
      ],
      correct: 'C',
      explanation:
        '"any" guarantees a tool call and leaves the choice of the schema to Claude. That fits when several schemas exist and the type is unknown. Exam vs practice: the newest models return a 400 error for "any" and for a forced tool. There, use "auto" with a clear request, or structured outputs with one schema that covers all types.',
      wrongExplanations: {
        A: 'Repeating costs time and money, and nothing guarantees that the next answer is a tool call.',
        B: 'Delivery notes and credit notes would be pressed into the invoice schema. The output looks valid but has wrong or invented fields.',
        D: '"auto" is the default when tools are given, so nothing changes there. JSON that is only requested in the prompt can also have syntax errors or missing fields.',
      },
    },
    {
      id: 3,
      topic: 'Enum with "other" and a detail field',
      domain: 'd4',
      task: '4.3',
      text: 'Insurance claims are sorted by an enum "damage_type" with the values water, fire, theft and storm. New kinds of damage appear every month, for example rodents or power surges. Today they end up in the nearest wrong category. You want correct data without a schema change for each new case. What do you do?',
      options: [
        {
          letter: 'A',
          text: 'Add the value "other" and a text field "damage_type_detail".',
        },
        {
          letter: 'B',
          text: 'Replace the enum with a free text field.',
        },
        {
          letter: 'C',
          text: 'Collect the new types and extend the enum every month.',
        },
        {
          letter: 'D',
          text: 'Keep the enum and tell the model to choose the closest category.',
        },
      ],
      correct: 'A',
      explanation:
        'The common cases keep fixed values that systems can work with. "other" gives unusual cases a correct place, and the detail field keeps the information. Frequent details show which value to add later.',
      wrongExplanations: {
        B: 'Free text gives "water", "Water damage" and "flooding" for the same thing. Reports and automatic processing need fixed values.',
        C: 'Until the next update, new types are still sorted wrongly. Each change also affects all downstream systems.',
        D: 'This is the current behavior. "Closest" hides new types behind a wrong label, and nobody notices them.',
      },
    },
    {
      id: 4,
      topic: 'A strict schema does not check the meaning',
      domain: 'd4',
      task: '4.3',
      relatedTasks: ['4.4'],
      text: 'After the change to strict tool schemas, your team sees no more invalid JSON. A developer wants to delete the validation step, "because the schema now guarantees the output." In a sample you find invoices where the shipping cost is in the tax field. What is the right conclusion?',
      options: [
        {
          letter: 'A',
          text: 'The schema is not strict enough. More required fields and narrower types will put each value in the right place.',
        },
        {
          letter: 'B',
          text: 'The validation can go, because such cases are rare and the JSON is valid.',
        },
        {
          letter: 'C',
          text: 'The model needs temperature 0, so that it puts values into the right fields.',
        },
        {
          letter: 'D',
          text: 'The schema guarantees structure and types, not the meaning. Keep checks for the content.',
        },
      ],
      correct: 'D',
      explanation:
        'A number in the wrong field is still a valid number. Strict schemas remove syntax and type errors, while semantic errors need their own checks after the extraction.',
      wrongExplanations: {
        A: 'The tax field was filled, with a value of the right type. More required fields do not change that and can lead to invented values.',
        B: 'The error is not visible in the format, so without validation it goes straight to accounting. Valid JSON is not the same as correct data.',
        C: 'Temperature affects how much the output varies, not whether the model understands the document. The same mistake would only be more consistent.',
      },
    },
    {
      id: 5,
      topic: 'Retry with the exact validation error',
      domain: 'd4',
      task: '4.4',
      text: 'Your validator rejects about 6% of the extractions, mostly because of formats: dates like "3rd of May 24" instead of ISO dates, or amounts with currency signs. Today the system sends the same request again, and most of these documents fail again. How should you change the retry?',
      options: [
        {
          letter: 'A',
          text: 'Send the same request up to five times, take the first valid result, and give up on the document after that.',
        },
        {
          letter: 'B',
          text: 'Send the document, the rejected extraction and the exact validation errors, and ask for a corrected version.',
        },
        {
          letter: 'C',
          text: 'Send only the error message, so that the retry stays short.',
        },
        {
          letter: 'D',
          text: 'Send the document with the note "the last answer was wrong, be more careful".',
        },
      ],
      correct: 'B',
      explanation:
        'The information is in the document, only the format is wrong, so a retry can work. With the source, the old output and the exact error, the model knows what to fix and how.',
      wrongExplanations: {
        A: 'Without feedback, nothing tells the model what was wrong. It makes the same formatting decision again.',
        C: 'Without the document and the old extraction, the model can not see which value is meant. It may guess the correction.',
        D: '"More careful" does not say which field failed or which format is expected. The model may change values that were correct.',
      },
    },
    {
      id: 6,
      topic: 'Retries can not find missing information',
      domain: 'd4',
      task: '4.4',
      relatedTasks: ['5.5'],
      text: 'For some supplier contracts, the field "payment_terms" is empty after the extraction. The validator starts three retries with detailed error feedback, but the field stays empty or contains an invented value. In these contracts the text says: "Payment terms as agreed in the framework agreement." This agreement is not part of the input. What should the system do?',
      options: [
        {
          letter: 'A',
          text: 'Raise the number of retries to ten for this field.',
        },
        {
          letter: 'B',
          text: 'Improve the error feedback: add an example of correct payment terms and the list of allowed formats.',
        },
        {
          letter: 'C',
          text: 'Stop the retries, and load the framework agreement or send the case to a person.',
        },
        {
          letter: 'D',
          text: 'Fill in the payment terms that most other suppliers have.',
        },
      ],
      correct: 'C',
      explanation:
        'Retries help when the information is there but in the wrong form. Here it is not in the input at all, so only another source can provide it. More attempts increase the risk of an invented value.',
      wrongExplanations: {
        A: 'Ten attempts read the same text without payment terms. They cost more and give the model more chances to invent something.',
        B: 'The example shows the format, but the format is not the problem. The model could even copy the values of the example.',
        D: 'This is a guess with a business risk. A wrong payment term looks the same as a correct one in the downstream system.',
      },
    },
    {
      id: 7,
      topic: 'Compare calculated and stated totals',
      domain: 'd4',
      task: '4.4',
      text: 'Your system extracts line items and totals from scanned invoices. Sometimes a line item is missed or a digit is read wrongly, and accounting notices it weeks later. You want to find such cases automatically during the extraction. Which design does this best?',
      options: [
        {
          letter: 'A',
          text: 'Extract the stated total and a total calculated from the line items, and flag differences.',
        },
        {
          letter: 'B',
          text: 'Extract only the line items and calculate the total in the downstream system, so that the model does no arithmetic.',
        },
        {
          letter: 'C',
          text: 'Ask the model for a confidence score for the whole invoice and flag low scores.',
        },
        {
          letter: 'D',
          text: 'Extract the total twice in the same call and compare both values.',
        },
      ],
      correct: 'A',
      explanation:
        'The two totals come from different parts of the document. If a line is missing or a digit is wrong, they do not match, and the difference marks the invoice for review. Both original values are kept.',
      wrongExplanations: {
        B: 'Avoiding arithmetic does not help here. Without the total from the document, there is nothing to compare with. A missed line gives a wrong total that looks right.',
        C: 'The model often does not know that it missed a line, so its score can still be high. One score per invoice also does not show where the problem is.',
        D: 'Both values come from the same place in the document. They match also when a line item is missing.',
      },
    },
    {
      id: 8,
      topic: 'How often to submit batches for a given SLA',
      domain: 'd4',
      task: '4.5',
      text: 'Documents arrive all day, and each result must be ready at most 30 hours after arrival. You want to use the Message Batches API, which can take up to 24 hours. After a batch ends, your own validation needs 1 hour. What is the longest interval between two batch submissions that still keeps the 30 hours in the worst case?',
      options: [
        {
          letter: 'A',
          text: '24 hours, because each batch ends within 24 hours.',
        },
        {
          letter: 'B',
          text: '6 hours, because 30 minus 24 is 6.',
        },
        {
          letter: 'C',
          text: '1 hour, because more frequent batches are always safer and each result should be ready as early as possible.',
        },
        {
          letter: 'D',
          text: '5 hours, because waiting, batch time and validation must fit into 30 hours together.',
        },
      ],
      correct: 'D',
      explanation:
        'In the worst case, a document arrives just after a submission and waits for the full interval. Then come up to 24 hours of batch time and 1 hour of validation: 5 + 24 + 1 = 30.',
      wrongExplanations: {
        A: 'A document can wait 24 hours for the next submission and then 24 hours for its batch. That is far more than 30 hours.',
        B: 'This forgets the validation. In the worst case, the result is ready after 6 + 24 + 1 = 31 hours.',
        C: 'One hour keeps the limit, but it is not the longest possible interval. It creates five times as many batches to manage.',
      },
    },
    {
      id: 9,
      topic: 'Resubmit only the failed documents',
      domain: 'd4',
      task: '4.5',
      text: 'A batch with 8,000 reports is finished. 7,850 requests succeeded. 150 failed because these reports were too long for the context window. How should you continue?',
      options: [
        {
          letter: 'A',
          text: 'Submit the complete batch again and hope that the long reports pass this time.',
        },
        {
          letter: 'B',
          text: 'Find the failed reports by their custom_id, split them into smaller parts, and submit only these again.',
        },
        {
          letter: 'C',
          text: 'Submit the 150 failed reports again without changes.',
        },
        {
          letter: 'D',
          text: 'Process all 8,000 reports again with real-time calls, because errors in batches can not be traced to single documents.',
        },
      ],
      correct: 'B',
      explanation:
        'The custom_id connects each result to its document, so you can select the failed ones exactly. They failed because of their length, so they must be split before the next try.',
      wrongExplanations: {
        A: 'You pay a second time for 7,850 results that you already have. The 150 long reports fail again.',
        C: 'Selecting only the failed ones is right, but their length has not changed. The same error comes back.',
        D: 'Each batch result can be traced by its custom_id. The context limit is also the same for real-time calls, so 150 reports would still fail.',
      },
    },
    {
      id: 10,
      topic: 'Test the prompt on a sample before a large batch',
      domain: 'd4',
      task: '4.5',
      text: 'You want to extract data from 60,000 old medical invoices with the Message Batches API. The prompt is new and was tested on three documents. A complete run is expensive, and each repetition can take up to another day. What should you do before you submit everything?',
      options: [
        {
          letter: 'A',
          text: 'Submit all 60,000 and correct the prompt when the results are there.',
        },
        {
          letter: 'B',
          text: 'Split the work into 60 batches with 1,000 documents each, so that a problem never affects the complete set.',
        },
        {
          letter: 'C',
          text: 'Improve the prompt on a sample with different layouts and years, then submit the rest.',
        },
        {
          letter: 'D',
          text: 'Test the prompt on the 50 newest invoices, because they are the easiest to check.',
        },
      ],
      correct: 'C',
      explanation:
        'Problems in the prompt repeat in every document. A sample that covers the real variety finds them early and cheaply, so most of the documents succeed in the first run.',
      wrongExplanations: {
        A: 'If the prompt has a mistake, you find out after paying for 60,000 results. Then a large part must run again.',
        B: 'All 60 batches use the same untested prompt, so a mistake in it affects every one of them.',
        D: 'The newest invoices probably share one modern layout. Problems with older layouts and bad scans stay hidden.',
      },
    },
    {
      id: 11,
      topic: 'Few-shot examples for different document structures',
      domain: 'd4',
      task: '4.2',
      text: 'You extract the sample size and the method from research papers. In some papers they are in a methods table, in others in running text, sometimes only in a footnote. The fields are often empty although the information is there. The prompt already lists all possible places in detail. What is the most effective next step?',
      options: [
        {
          letter: 'A',
          text: 'Add examples of correct extractions from a table, running text and a footnote.',
        },
        {
          letter: 'B',
          text: 'Make the list of possible places in the prompt longer.',
        },
        {
          letter: 'C',
          text: 'Make both fields required in the schema, so that the model must search until it finds a value.',
        },
        {
          letter: 'D',
          text: 'Set the temperature to 0, so that the extraction is always the same.',
        },
      ],
      correct: 'A',
      explanation:
        'The examples show how the same information looks in different structures and what the right output is. The model can apply this to new layouts, which works better than one more description.',
      wrongExplanations: {
        B: 'The detailed list did not solve the problem. More of the same text has little chance to do better.',
        C: 'For papers that really do not give a sample size, the model would have to invent one. Wrong values are worse than empty fields.',
        D: 'A stable output is not a correct output. The model would leave the same fields empty each time.',
      },
    },
    {
      id: 12,
      topic: 'Good total accuracy can hide a weak segment',
      domain: 'd5',
      task: '5.5',
      text: 'Your extraction system reaches 97% accuracy on a test set with 5,000 documents. Management wants to stop the human review. The set contains 4,600 typed forms and 400 handwritten ones. What should you check first?',
      options: [
        {
          letter: 'A',
          text: 'Whether the accuracy stays at 97% when you repeat the test with the same documents.',
        },
        {
          letter: 'B',
          text: 'Whether a newer model gets more than 97% on the same test set.',
        },
        {
          letter: 'C',
          text: 'Whether the average confidence of the model is also about 97%.',
        },
        {
          letter: 'D',
          text: 'The accuracy for each document type and each field.',
        },
      ],
      correct: 'D',
      explanation:
        'Typed forms are 92% of the set and dominate the total. The handwritten forms could be right in only 65% of the cases, and the total would still look good. Review can be reduced only for segments with proven accuracy.',
      wrongExplanations: {
        A: 'The repetition shows that the result is stable. It does not show where the errors are.',
        B: 'A better total has the same weakness. You still do not know how the system performs on handwritten forms.',
        C: 'The average confidence is one more total. It also says little as long as nobody has compared the scores with labeled data.',
      },
    },
    {
      id: 13,
      topic: 'Sample high-confidence results after launch',
      domain: 'd5',
      task: '5.5',
      text: 'Your system accepts extractions with high confidence automatically and sends the others to reviewers. After three months, a customer finds a systematic error: a new form layout was read wrongly, always with high confidence. Which process would have found this earlier?',
      options: [
        {
          letter: 'A',
          text: 'A higher confidence threshold for automatic acceptance.',
        },
        {
          letter: 'B',
          text: 'A regular check of random accepted extractions, stratified by document type and layout.',
        },
        {
          letter: 'C',
          text: 'A second reviewer for each extraction with low confidence.',
        },
        {
          letter: 'D',
          text: 'A monthly report with the number of extractions per confidence level and the trend for each document type.',
        },
      ],
      correct: 'B',
      explanation:
        'The errors were in the group that nobody looked at. A stratified random sample measures the real error rate there, and it also includes small or new groups such as a new layout.',
      wrongExplanations: {
        A: 'The model was very sure about the wrong values. They would pass a higher threshold too, while more correct results go to review.',
        C: 'The errors never reached the reviewers, because their confidence was high. More review of the other group does not find them.',
        D: 'The report shows how confident the model is, not whether it is right. The wrong extractions would look like good news.',
      },
    },
    {
      id: 14,
      topic: 'Calibrate review thresholds with labeled data',
      domain: 'd5',
      task: '5.5',
      text: 'The model gives a confidence value for each extracted field. The team wants to send uncertain fields to three reviewers, who can check about 400 fields per day. A colleague suggests a threshold of 90% for all fields, "because 90% sounds safe." How should you set the thresholds?',
      options: [
        {
          letter: 'A',
          text: 'Use 90% for all fields and change it when customers complain.',
        },
        {
          letter: 'B',
          text: 'Ask the model which threshold it recommends for each field.',
        },
        {
          letter: 'C',
          text: 'Compare confidence and real accuracy per field on a labeled validation set, and set the thresholds so that the reviewers get the riskiest fields.',
        },
        {
          letter: 'D',
          text: 'Send 400 random fields per day to the reviewers and ignore the confidence.',
        },
      ],
      correct: 'C',
      explanation:
        'A raw confidence value is not a probability. Labeled data shows what a score really means for each field, so you can choose thresholds that match the real risk and the time of the reviewers.',
      wrongExplanations: {
        A: 'A score of 90% can mean 99% accuracy for a date and 70% for an address. One guessed number gives too much review in one place and too little in another.',
        B: 'The model does not know its own error rate. Its recommendation has the same calibration problem as its scores.',
        D: 'Random samples are good for measuring quality. As the only rule, they spend most of the limited time on fields that are correct.',
      },
    },
    {
      id: 15,
      topic: 'Dates explain apparent contradictions',
      domain: 'd5',
      task: '5.6',
      text: 'You extract company data from several sources and merge them. For one company, a report gives 1,200 employees and a press article 1,750. The system marks this as a contradiction and sends it to review. The report is from 2023, the article from 2026, and both numbers were right at their time. Hundreds of such cases block the reviewers. What should you change?',
      options: [
        {
          letter: 'A',
          text: 'Extract a date with each value, and compare only values from the same period.',
        },
        {
          letter: 'B',
          text: 'Always keep the higher number and drop the other one, because companies usually grow over time.',
        },
        {
          letter: 'C',
          text: 'Calculate the average of both numbers and store it with a note.',
        },
        {
          letter: 'D',
          text: 'Switch off the check for contradictions for the number of employees.',
        },
      ],
      correct: 'A',
      explanation:
        'Without a date, a normal change over time looks like a conflict. With a date and a source for each value, the system can show the development and report only real contradictions.',
      wrongExplanations: {
        B: 'Companies also get smaller, and a source can be wrong. A fixed rule drops one value and its source without any reason.',
        C: 'About 1,475 employees was perhaps never true. The average hides both original values and helps nobody.',
        D: 'Real contradictions, for example two different numbers for the same year, would then go unnoticed.',
      },
    },
  ],
};
