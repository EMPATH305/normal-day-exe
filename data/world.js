/* Scene dialogue and discoverable objects — edit this file to change the story. */
window.NORMAL_DAY_PLACES = [
{id:"cafe",title:"THE VERY NORMAL CAFÉ",icon:"☕",desc:"An excellent place to begin another perfectly ordinary day.",welcome:"Good morning. You will have the usual. You always do.",items:[
["menu","The menu","47 beverages. Every single one says REGULAR COFFEE in smaller print."],
["clock","The clock","8:17. Still 8:17. You check your phone. It also says 8:17."],
["guest","The customer","He spills coffee on his shirt. Two seconds later, the cup is full again."]],
actions:[["Ask for soup","odd","Absolutely, says the barista, handing you coffee in a soup bowl."],["Ask whether today is yesterday","question","The barista whispers: Please. Not in front of the others."],["Order the usual","routine","A receipt prints: THANK YOU FOR YOUR 834TH FIRST VISIT."]]},
{id:"office",title:"DEPARTMENT OF EXISTENCE",icon:"🗂️",desc:"Your employment makes the world go around. Allegedly.",welcome:"Please submit proof that you existed this morning, in triplicate.",items:[
["printer","The printer","IT IS PRINTING A DOCUMENT THAT CERTIFIES IT IS NOT A PRINTER."],
["coworker","Your coworker","The same person has been Employee of the Month since the year 0000."],
["calendar","The calendar","Monday, Monday, Monday, Monday, Monday, Monday, Monday."]],
actions:[["Submit a blank paper","odd","APPROVED. Your manager congratulates the empty paper."],["Ask what the company makes","question","More departments, says your manager. He immediately denies this."],["Sign the existence form","routine","You are officially permitted to have been here."]]},
{id:"park",title:"MANDATORY LEISURE PARK",icon:"🌳",desc:"Take a break. Relaxation is not optional.",welcome:"Welcome to the park. Please enjoy your scheduled spontaneous happiness.",items:[
["sign","The sign","DO NOT FORM A QUEUE. Forty people are waiting underneath."],
["pigeon","The pigeon","The pigeon politely asks you to accept its Terms of Service."],
["bench","The bench","RESERVED FOR THE IDEA OF SITTING. No one is sure what that means."]],
actions:[["Step outside the queue","odd","You somehow reappear at the back of the same queue."],["Ask the pigeon what is real","question","Coo, says the pigeon. Then: Not much. Keep walking."],["Enjoy the mandatory break","routine","You receive a medal for relaxing correctly."]]},
{id:"bank",title:"CIVIC BANK OF FREE CITY",icon:"🏦",desc:"All transactions and inconveniences occur on schedule.",welcome:"Attention customers: today's robbery will commence in exactly five seconds.",items:[
["schedule","The timetable","ROBBERY 09:00. RESCUE 09:03. THANK-YOU SPEECH 09:04."],
["clerk","The bank clerk","The clerk asks the robber to take a numbered ticket first."],
["camera","The security camera","It follows everybody in the room. Except you. Until you look away."]],
actions:[["Interrupt the robbery","odd","The robber sighs. This is not in my script, he says."],["Ask why no one is scared","question","The entire bank falls silent. The clerk looks directly at you."],["Take a numbered ticket","routine","Your ticket number is 000. The display has never changed."]]}
];
