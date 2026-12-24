/* How to Use: this app's own guide topics and tour steps. Shared topics (menu, Aa, backup, offline, install, updates) come from js/tour.js.
   Format and writing rules: app-howto-tour skill. Test after any change: python scripts/check_howto.py <app>.
   Never open #/fresh, #/quick, #/tagalog or #/misses in a step: they start a new session over the one in progress. */
window.HOWTO = {
  prefix: 'mse:v1:',
  restore: ['recentPages'],
  quick: ['around', 'session', 'topic', 'glossary', 'display', 'backup'],
  topics: [
    {
      id: 'session', title: 'Practice with cases', summary: 'Read a case and name the finding',
      body: [
        'Tap **Start session** on Home. You get 20 cases unless you choose another length.',
        { steps: ['Read the case.', 'Tap the term that fits best. The four choices are easy to confuse on purpose.', 'Read why it is right and how to tell it apart from the others. You also see how to write it in the chart, or a tip for the bedside.', 'Tap **Next case**.'] },
        'You can leave at any time. **Continue session** on Home brings you back to the same case.',
        'On a keyboard, press **1** to **4** to answer and **Enter** for the next case.',
        { note: 'All cases are fictional and written for training.' }
      ],
      tour: [
        { quick: true, home: true, target: '#v-home .resume__btn', title: 'Start here', text: 'Read a short case and pick the finding that fits best. The app explains the answer right after.' },
        { home: true, target: '#v-home .resume__links a[href="#/custom"]', title: 'Make your own session', text: 'Choose the topics, the language and how many cases you want.' },
        { home: true, target: '#v-home a[href="#/misses"]', title: 'Go back to what you missed', text: 'Cases you got wrong are counted here, so you can try them again.' }
      ]
    },
    {
      id: 'topic', title: 'Practice one topic', summary: 'Mental status, interviewing or Tagalog cases',
      body: [
        'Home has a group for each area: **Mental status**, **Interviewing · Shea**, **Tagalog cases**, **Suicide and violence**, **MI and medication** and **Culture or pathology?** Every topic is also listed in the menu.',
        'On a topic page, tap **Practice this domain** for cases on that topic only. **Drill this term** gives you one term together with the ones it is confused with.',
        'In Tagalog cases, **Show English** gives the translation. You also see it after you answer.'
      ],
      tour: [
        { quick: true, home: true, target: '#v-home .hub[href="#/domain/tp"]', title: 'Choose a topic', text: 'Practice one area at a time: mental status, interviewing, Tagalog cases and more.' },
        { quick: true, at: '#/domain/tp', target: '#dPractice', title: 'Cases on this topic only', text: 'This starts a session on just this topic. The terms it covers are explained below.' },
        { at: '#/domain/tp', target: '#v-domain [data-drill]', title: 'Drill one term', text: 'Get cases on this term and the ones it is easily confused with.' },
        { home: true, target: '#v-home .hub[href="#/tagalog"]', title: 'Practice in Tagalog', text: 'Cases with patient lines in Tagalog. The English is there when you need it.' }
      ]
    },
    {
      id: 'glossary', title: 'Look up a term', summary: 'Definitions and how to tell terms apart',
      body: [
        'Tap **Glossary** and type a term. Each one has its definition, how to tell it apart from similar terms, a sample line and the Shea chapter to read.',
        'The search button at the top finds terms too, from any page.'
      ],
      tour: [
        { quick: true, at: '#/glossary', target: '#gq', title: 'Look up a term', text: 'Type here to find a finding or technique, with its definition and how to tell it apart.' },
        { at: '#/glossary', target: '#gloss .term', title: 'What each card tells you', text: 'The definition, what sets it apart, a sample line and the Shea chapter to read.' }
      ]
    },
    {
      id: 'progress', title: 'See how you are doing', summary: 'Accuracy by topic and terms to revisit',
      body: [
        'Tap **Progress**. After a few cases it shows your accuracy for each topic and the terms to revisit.',
        'A term counts as mastered once you get it right on two different cases, or on its only case.'
      ],
      tour: [{ at: '#/progress', target: '#prog .stat-lead', title: 'Your progress', text: 'Your accuracy by topic and the terms to revisit show up on this page as you practice.' }]
    }
  ]
};
