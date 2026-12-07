/* All full-length writing tasks. Loaded by writing/index.html and writing/task.html.
   type: 'task1' (20 min, 150+ words) or 'task2' (40 min, 250+ words).
   model: paragraphs of a model answer, shown only after the student has written. */
var TASKS = [
  /* ---------------- TASK 1 ---------------- */
  {
    id: 't1-bar', type: 'task1', level: 1, kind: 'Bar chart', title: 'Internet use in five countries',
    intro: 'The bar chart below shows the percentage of the population who used the internet in five countries in 2010 and 2020.',
    img: 'img/A_bar.png',
    alt: 'Grouped bar chart of internet use in 2010 and 2020 (percent). Japan 78 and 93, Germany 82 and 92, Brazil 41 and 81, India 10 and 47, Nigeria 11 and 36.',
    tips: [
      'Do not describe five countries one by one. Group them: the two leaders, the big risers, the low starters.',
      'Check who was top in 2010 and whether they were still top in 2020.',
      'A difference between two percentages is in percentage points.'
    ],
    model: [
      'The bar chart compares the percentage of people who used the internet in five countries in 2010 and 2020.',
      'Overall, internet use rose in every country over the decade. The largest increases occurred in Brazil and India, while Japan and Germany remained far ahead of the other three throughout.',
      'In 2010, Germany had the highest figure at 82%, followed by Japan at 78%. In 2010, these two were the only countries with more than three-quarters of their population online. By 2020 both had passed 90%, with Japan (93%) overtaking Germany (92%). Germany\'s rise of 10 percentage points was the smallest of the five.',
      'The other three countries started from much lower levels. Brazil\'s figure doubled from 41% to 81%, the largest rise of the five at 40 percentage points, while India\'s rose almost fivefold, from 10% to 47%. Nigeria also increased, from 11% to 36%, but it still had the lowest proportion of internet users in 2020. As a result, the gap between the highest and lowest figures narrowed from 72 to 57 percentage points.'
    ],
    notice: ['The overview has no numbers and names two features: everyone rose, and the leaders stayed ahead.', 'A change of leader (Japan overtaking Germany) is stated.', '"Percentage points" is used for the gap between two percentages.']
  },
  {
    id: 't1-teens', type: 'task1', level: 1, kind: 'Line graph', title: 'How teenagers spend their time',
    intro: 'The graph below shows the average number of hours per week that teenagers in one country spent on four activities between 2000 and 2020.',
    img: 'img/teen_activities.png',
    alt: 'Line graph of hours per week, 2000, 2005, 2010, 2015, 2020. Watching TV 18, 17, 15, 11, 8. Playing video games 4, 7, 9, 12, 14. Sport 7, 7, 8, 7, 7. Reading 6, 5, 4, 3, 3.',
    tips: [
      'Four lines: group them by trend (two moved a lot, two hardly did), not one by one.',
      'Find the crossing point: when did video games overtake television?',
      'A flat line is still a trend. Say that sport stayed almost the same.'
    ],
    model: [
      'The line graph shows the average number of hours per week that teenagers in one country spent on four activities between 2000 and 2020.',
      'Overall, time spent on video games rose substantially, whereas time spent on television and reading fell. Sport remained almost unchanged, and by 2020 video games had become the most popular activity.',
      'Television was the most popular activity at the start of the period, at 18 hours a week, but it declined steadily to just 8 hours in 2020. Video games moved in the opposite direction, climbing from only 4 hours in 2000 to 14 hours in 2020 and overtaking television between 2010 and 2015.',
      'The two remaining activities were far less affected. Time spent on sport stayed close to 7 hours throughout, with a small peak of 8 hours in 2010. Reading was the least popular activity by 2020: it fell gradually from 6 hours in 2000 to 3 hours in 2015, and then remained at that level.'
    ],
    notice: ['The key feature, video games overtaking television, is in the overview and in the detail.', 'Sport is not ignored: "stayed close to 7 hours" is a trend.', 'Each detail paragraph groups lines that behaved alike.']
  },
  {
    id: 't1-pies', type: 'task1', level: 2, kind: 'Pie charts and table', title: 'Energy sources',
    intro: 'The pie charts show the sources of energy used in one country in 1990 and 2020. The table shows the total energy consumption.',
    img: 'img/B_pies.png',
    alt: 'Two pie charts. 1990: coal 38 percent, oil 27, gas 20, nuclear 10, renewables 5. 2020: coal 9, oil 12, gas 36, nuclear 14, renewables 29.',
    extra: '<table class="data"><thead><tr><th>Year</th><th>Total energy consumption (million tonnes of oil equivalent)</th></tr></thead><tbody><tr><td>1990</td><td>480</td></tr><tr><td>2020</td><td>520</td></tr></tbody></table>',
    tips: [
      'Two charts and a table: mention all three, but the table needs only one short sentence.',
      'Compare the same source across the two years (coal 38% to 9%), not source by source in isolation.',
      'Useful: accounted for, made up, the largest share, more than halved, nearly doubled, rose almost sixfold, overtook.'
    ],
    model: [
      'The pie charts compare the sources of energy used in one country in 1990 and 2020, and the table shows total energy consumption in those two years.',
      'Overall, the country moved away from coal and oil towards gas and renewable energy, and total consumption rose slightly.',
      'In 1990, coal was the main source, supplying 38% of energy, followed by oil (27%) and gas (20%). Nuclear power and renewables made up only 10% and 5% respectively. By 2020, the share of coal had fallen sharply to 9%, and oil had more than halved to 12%. Taken together, the three fossil fuels supplied 85% of energy in 1990 but only 57% in 2020.',
      'In contrast, gas became the leading source, rising from 20% to 36%, while renewables increased almost sixfold to 29%, overtaking both coal and oil and becoming the second largest source. Nuclear power grew only slightly, from 10% to 14%. Total consumption rose by about 8%, from 480 to 520 million tonnes of oil equivalent.'
    ],
    notice: ['The overview says which sources lost and gained ground, and what happened to the total. No numbers.', 'The table gets one sentence at the end.', 'Gas replacing coal as the largest source is stated.']
  },
  {
    id: 't1-devices', type: 'task1', level: 2, kind: 'Line graph (new)', title: 'Household devices',
    intro: 'The graph below shows the percentage of households that owned a computer, a smartphone and a tablet in one country between 2008 and 2020.',
    img: 'img/E_devices.png',
    alt: 'Line graph, 2008 to 2020 in steps of two years. Computer 62, 67, 72, 74, 75, 73, 71 percent. Smartphone 8, 20, 38, 55, 70, 81, 88. Tablet 1, 2, 12, 30, 44, 52, 55.',
    tips: [
      'Three lines with three different stories: one rose then slipped, one rose very fast, one grew from almost nothing.',
      'The key feature is the crossing: smartphone overtook computer between 2016 and 2018.',
      'Give a peak for the computer line and the start and end figures for the others.'
    ],
    model: [
      'The line graph shows the percentage of households that owned a computer, a smartphone and a tablet in one country between 2008 and 2020.',
      'Overall, smartphone and tablet ownership grew rapidly, whereas computer ownership rose only slightly and then declined. By the end of the period the smartphone was the most widespread device, having overtaken the computer.',
      'In 2008, computers were by far the most common device, found in 62% of households, while only 8% owned a smartphone and almost none had a tablet (1%). Computer ownership then rose steadily to a peak of 75% in 2016 before falling slightly to 71% in 2020.',
      'By contrast, the smartphone showed the most dramatic growth, increasing elevenfold from 8% to 88%. It passed the computer between 2016 and 2018, when it reached 81% compared with 73%. Tablet ownership also climbed sharply, from 1% to 55%, although it remained the least common of the three devices throughout.'
    ],
    notice: ['"Elevenfold" is exact: 88 divided by 8 is 11.', 'The computer line gets a peak (75% in 2016) and a later fall, not just "it rose".', 'The overtaking is placed between two data points, because the lines cross between 2016 and 2018.']
  },
  {
    id: 't1-maps', type: 'task1', level: 3, kind: 'Maps', title: 'Westbury maps',
    intro: 'The maps below show the town of Westbury in 2000 and in 2025. The dotted line on the 2025 map is a new riverside footpath.',
    img: 'img/C_maps.png',
    alt: 'Two maps of Westbury. 2000: station in the west, Main Street running east to the river, factory beside the river, farmland to the north, houses, school and park to the south. 2025: factory replaced by apartments, footpath along the river, shopping centre and car park on eastern farmland with a new road, new car park by the station, school extended, park unchanged.',
    tips: [
      'Maps have no numbers. The overview says what kind of change happened (more built up, more commercial) and what stayed the same.',
      'Use directions and places: to the north of, beside the river, next to the station, between.',
      'Change verbs: was demolished, was replaced by, was converted into, was extended, was built, remained unchanged.',
      'Describe only what is on the maps. Do not guess why the council did it.'
    ],
    model: [
      'The two maps show how the town of Westbury changed between 2000 and 2025.',
      'Overall, the town became more developed and more commercial. The factory and part of the farmland disappeared and were replaced by apartments and shops, while the railway, Main Street and the park remained unchanged.',
      'In 2000, the station stood on the western edge of the town, beside the railway, and Main Street ran east towards the river. A factory stood next to the river, to the north of Main Street, and a large area of farmland lay further north. To the south of the street there were houses, a school and a park.',
      'By 2025, the factory had been demolished and apartments built in its place, and a footpath had been added along the river bank. The eastern half of the farmland had been replaced by a shopping centre and a car park, which were linked to Main Street by a new road. In addition, a car park had been built beside the station, and the school had been extended westwards, which slightly reduced the area of housing.'
    ],
    notice: ['The overview names the kind of change and one thing that stayed the same.', 'Past perfect and passive are used for changes seen from 2025.', 'Details are grouped by area (station, river, farmland, south), not in random order.']
  },
  {
    id: 't1-process', type: 'task1', level: 3, kind: 'Process (new)', title: 'Recycling plastic bottles',
    intro: 'The diagram below shows how used plastic bottles are recycled and turned into new products.',
    img: 'img/F_process.png',
    alt: 'Process diagram in eight stages: 1 bottles collected from recycling bins; 2 transported to a sorting plant; 3 sorted by type and colour, non-plastic items removed; 4 crushed and pressed into large bales; 5 bales shredded into small flakes; 6 flakes washed in hot water then dried; 7 flakes melted and forced through a machine to make pellets; 8 pellets sent to factories to make new products such as clothing fibres, bags and bottles.',
    tips: [
      'Use the passive voice: bottles are collected, flakes are washed. There is no "who" in a process.',
      'Overview: how many stages, where it starts, where it ends, and whether it is man-made or natural.',
      'Link the stages with First, Next, Then, After that, Finally, and group some stages together instead of writing eight separate sentences.'
    ],
    model: [
      'The diagram illustrates the process by which used plastic bottles are recycled and turned into new products.',
      'Overall, the process has eight stages, from the collection of the bottles to the manufacture of new items, and it is an entirely man-made, mostly mechanical procedure in which the plastic is gradually broken down, cleaned and reshaped.',
      'First, used bottles are collected from recycling bins and transported to a sorting plant. There they are sorted by type and colour, and any non-plastic items are removed. The sorted bottles are then crushed and pressed into large bales, which are shredded into small flakes.',
      'Next, the flakes are washed in hot water to remove labels and dirt, and they are dried. After that, the clean flakes are melted, and the liquid plastic is forced through a machine that produces small pellets. Finally, the pellets are sent to factories, where they are used to make new products such as clothing fibres, bags and new bottles.'
    ],
    notice: ['The overview counts the stages and names the start and the end.', 'Every verb is passive (are collected, are sorted, are washed).', 'Stages are grouped into two paragraphs with sequencing words.']
  },

  /* ---------------- TASK 2 ---------------- */
  {
    id: 't2-prison', type: 'task2', level: 2, kind: 'Discussion and opinion', title: 'Prison sentences or alternatives',
    question: ['Some people believe that the best way to reduce crime is to give longer prison sentences. Others believe that there are better alternatives.', 'Discuss both views and give your own opinion.'],
    guide: [
      'Introduction: paraphrase both views, then give your opinion.',
      'Body 1: one view, explained, with a concrete example. Be fair to it.',
      'Body 2: the other view, explained, with a concrete example. Make clear which you support.',
      'Conclusion: your opinion again in new words, one reason, no new ideas.'
    ],
    model: [
      'The question of how to reduce crime divides people into two groups: one believes that longer prison sentences would be effective, while the other argues that there are better alternatives. I personally agree more with the second group; however, both views deserve consideration.',
      'Longer prison sentences could reduce crime in two ways. Firstly, the threat of a long sentence may deter people from offending, particularly in the case of crimes such as theft or drug dealing, where sentences are currently fairly short. Someone who knows that they could spend a decade in prison may think twice before committing such a crime. Secondly, for serious offences such as murder, a long sentence keeps dangerous individuals away from society for longer, and it also gives them more time to change and be rehabilitated, which may reduce the probability that they will reoffend.',
      'On the other hand, there are alternatives that could prevent crime before it happens. For example, better education in schools, or state investment that creates jobs and reduces poverty, could stop many young people from turning to crime in the first place. Countries such as Norway, which focus on education and rehabilitation in prisons, are often reported to have much lower reoffending rates than countries that rely on long sentences. Moreover, longer sentences lead to overcrowded prisons, which are expensive and make rehabilitation harder, and this problem can be avoided with alternative solutions. Such measures would therefore benefit society as a whole, not just reduce crime.',
      'In conclusion, although longer sentences may deter some criminals and protect society from the most dangerous ones, I believe that alternatives are the better approach. Rather than relying on a bigger threat, governments should tackle the causes of crime, which would also improve the quality of life of everybody.'
    ],
    notice: ['The opinion appears in the introduction and again in the conclusion.', 'Each body paragraph uses Point, Example, Explain, Link.', 'The example names a real case (Norway), not the idea again.']
  },
  {
    id: 't2-skills', type: 'task2', level: 2, kind: 'Opinion (agree or disagree)', title: 'Life skills in schools',
    question: ['Some people think that schools should spend less time on academic subjects such as maths and history, and more time teaching practical life skills such as cooking, managing money and first aid.', 'To what extent do you agree or disagree?'],
    guide: [
      'Introduction: paraphrase, then give your position (fully agree, partly agree, or disagree).',
      'Body 1: your strongest reason, with a concrete example.',
      'Body 2: your second reason, or the opposite view answered. If you partly agree, say exactly what you agree with and what you do not.',
      'Conclusion: the same position in new words, one reason, no new ideas.'
    ],
    model: [
      'Some people argue that schools should devote less time to subjects such as maths and history so that students can learn practical skills like cooking, budgeting and first aid. I partly agree with this view: life skills deserve a place in the timetable, but they should not replace academic subjects.',
      'There are strong reasons to teach practical skills at school. Many young people leave education without knowing how to manage money, and this can lead to debt and stress in early adulthood. For example, a short course on budgeting and taxes would help students avoid common mistakes with credit cards and loans. First aid is another useful skill, because a student who has learned how to help someone who is choking may save a life. These skills are used every day, whereas some academic content is soon forgotten.',
      'However, academic subjects should not be reduced too much. Maths and history develop logical thinking, analysis and an understanding of society, which are essential for university and for most careers. A student who cannot solve problems or evaluate evidence will find it difficult to succeed, whatever practical skills they have. Moreover, many life skills can be learned at home or in short, focused lessons, so they do not need as much time as a full academic subject.',
      'In conclusion, practical skills should be added to the curriculum, but only as a small part of it. A balance, such as one or two hours a week, would prepare students both for exams and for everyday life.'
    ],
    notice: ['"Partly agree" is stated in the introduction and the conclusion names exactly which part.', 'Body 2 answers the opposite view instead of ignoring it.', 'The same position is kept in all four paragraphs.']
  },
  {
    id: 't2-phones', type: 'task2', level: 2, kind: 'Problem and solution (new)', title: 'Phones and concentration',
    question: ['In many countries, young people spend more and more time on their phones and find it hard to concentrate on school or work.', 'What problems does this cause, and what can be done to solve them?'],
    guide: [
      'Introduction: paraphrase, then say you will cover the problems and then the solutions.',
      'Body 1: two problems, each explained, with an example.',
      'Body 2: two or three solutions, each matched to a problem. Say who acts: schools, parents, companies, governments.',
      'Conclusion: one sentence on the problems, one on the most effective solution.'
    ],
    model: [
      'Smartphones now take up a large part of young people\'s day, and many of them struggle to concentrate on their studies or jobs. This essay will explain the main problems this causes and suggest several practical solutions.',
      'The first problem is that constant notifications interrupt learning. A student who checks messages every few minutes needs time to refocus each time, so homework takes longer and understanding is weaker. This is likely to lead to lower exam results and, later, poorer performance at work. A second problem is that heavy phone use reduces sleep and face-to-face contact. For example, teenagers who scroll in bed late at night often arrive at school tired, which makes concentration even harder.',
      'Several measures could reduce these effects. Schools can introduce simple rules, such as collecting phones during lessons or allowing them only for learning tasks, as France has done for younger students. This would protect classroom time and teach students to manage their attention. At home, parents can agree on a time after which phones are switched off or left outside the bedroom, which would improve sleep. Finally, app developers could be required to offer tools that limit screen time and silence notifications by default, so that the responsibility does not fall on young people alone.',
      'In conclusion, constant phone use damages concentration, learning and sleep, but these problems can be reduced if schools, families and technology companies each play their part. Of these measures, clear rules in schools are probably the most effective, because they change habits immediately.'
    ],
    notice: ['Each solution answers a problem: school rules for lessons, bedtime rules for sleep.', 'Every solution names who acts (schools, parents, app developers).', 'The conclusion ranks the solutions instead of just repeating them.']
  },
  {
    id: 't2-online', type: 'task2', level: 2, kind: 'Advantages and disadvantages (new)', title: 'Studying online',
    question: ['More and more people are choosing to study online instead of attending a university campus.', 'Do the advantages of this trend outweigh the disadvantages?'],
    guide: [
      'Introduction: paraphrase, then give your verdict now ("Although ..., I believe the advantages outweigh the disadvantages").',
      'Body 1: the advantages (one or two), explained, with an example.',
      'Body 2: the disadvantages, then why they are smaller or can be reduced.',
      'Conclusion: repeat the verdict in new words.'
    ],
    model: [
      'Online courses have become a popular alternative to traditional university attendance. Although this trend has some drawbacks, I believe that its advantages are greater.',
      'The main advantages are flexibility and lower cost. Students can watch lectures at any time, so they can work part-time or care for family members while they study. They also save money on rent, transport and relocation. For example, a student from a small town can follow a course from a leading university in another country without moving, which would otherwise be unaffordable for many families. Another benefit is that recorded lectures can be repeated, so students can revise difficult topics as often as they need. Together, these features widen access to education, especially for people with limited money or time.',
      'However, online study also has disadvantages. Students may feel isolated and lose motivation without classmates and teachers to keep them on track, and many courses are abandoned before completion for this reason. In addition, some employers may still value a campus degree more highly, although this attitude is slowly changing. Practical subjects, such as chemistry or engineering, also need laboratories and equipment that cannot easily be replaced by video lessons. Nevertheless, these problems are smaller than they appear. Online groups and regular video meetings can reduce isolation, and universities can offer a mixture of online lessons and short practical sessions on campus.',
      'In conclusion, despite the risk of isolation and the limits for practical subjects, online study offers flexibility, lower costs and wider access, so I believe that its advantages outweigh its disadvantages.'
    ],
    notice: ['The verdict is in the introduction and the conclusion.', 'Body 2 does not stop at the disadvantages: it explains why they are smaller.', 'The example is concrete: a student in a small town following a course abroad.']
  },
  {
    id: 't2-cooking', type: 'task2', level: 3, kind: 'Two-part question (new)', title: 'Ready-made meals',
    question: ['In many countries, fewer people are learning to cook at home and more people are buying ready-made meals.', 'Why is this happening? Is it a positive or negative development?'],
    guide: [
      'Introduction: paraphrase, then answer both questions in one line each (the reasons, and your view).',
      'Body 1: question 1, the reasons, with an example.',
      'Body 2: question 2, your view with reasons and an example. Briefly admit the other side.',
      'Conclusion: summarise both answers.'
    ],
    model: [
      'Cooking at home is becoming less common, while sales of ready-made meals continue to grow in many countries. This essay will explain the main reasons for this change and argue that, on balance, it is a negative development.',
      'There are two main reasons for this trend. Firstly, modern working life leaves people with little time. Many adults return home late and prefer to heat a meal in minutes rather than spend an hour preparing one. For example, a family in which both parents work full-time may buy ready meals on most weekday evenings. Secondly, ready meals and delivery apps have become cheaper and easier to use, and supermarkets now offer a wide choice. As a result, many young people grow up without seeing how food is prepared, and they never learn to cook themselves.',
      'I believe that this is mainly a negative development. Ready-made meals are often high in salt, sugar and fat, so people who eat them regularly are more likely to develop health problems such as obesity and heart disease. In addition, cooking is a useful life skill that saves money and brings families together; children who help to prepare a meal learn about nutrition and spend time with their parents. On the other hand, ready meals do save time for busy people, and some healthier options exist. Nevertheless, these benefits do not outweigh the long-term damage to health and to family life.',
      'In conclusion, people cook less because of a lack of time and the convenience of cheap ready meals, and I believe that this trend is harmful to both health and family life.'
    ],
    notice: ['Both questions are answered in the introduction, then one per paragraph.', 'Body 2 admits the other side ("ready meals do save time") and explains why it is weaker.', 'The conclusion answers both questions in one sentence.']
  }
];
