export interface ClassicPoet {
  id: string;
  name: string;
  bio: string;
  era: string;
  born: string;
  died: string;
  image: string;
}

export interface ClassicPoem {
  id: string;
  title: string;
  authorId: string;
  year: string;
  era: string;
  readingTime: string;
  content: string;
  about: string;
  themes: string[];
  literaryDevices: {
    name: string;
    description: string;
  }[];
  whyItMatters: string;
}

export const CLASSIC_POETS: ClassicPoet[] = [
  {
    id: "walt-whitman",
    name: "Walt Whitman",
    bio: "Walt Whitman was an American poet known for his bold, free verse style. He wrote the famous poetry collection Leaves of Grass. “O Captain! My Captain!” is different from his usual style because it has rhyme and structure. He wrote it after the assassination of Abraham Lincoln, whom he deeply admired. It became one of the most famous elegies in American history.",
    era: "19th Century / American Civil War",
    born: "May 31, 1819",
    died: "March 26, 1892",
    image: "https://images.unsplash.com/photo-1587731556938-38755b4803a6?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "emily-dickinson",
    name: "Emily Dickinson",
    bio: "Emily Dickinson was an American poet. Little-known during her life, she has since been regarded as one of the most important figures in American poetry.",
    era: "19th Century",
    born: "December 10, 1830",
    died: "May 15, 1886",
    image: "https://images.unsplash.com/photo-1474932430478-367dbb6832c1?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "william-shakespeare",
    name: "William Shakespeare",
    bio: "William Shakespeare was an English playwright, poet and actor. He is widely regarded as the greatest writer in the English language and the world's greatest dramatist.",
    era: "Renaissance",
    born: "April 1564",
    died: "April 23, 1616",
    image: "https://images.unsplash.com/photo-1580129923231-238a6493ddc5?q=80&w=800&auto=format&fit=crop"
  }
];

export const CLASSIC_POEMS: ClassicPoem[] = [
  {
    id: "o-captain-my-captain",
    title: "O Captain! My Captain!",
    authorId: "walt-whitman",
    year: "1865",
    era: "American Civil War / 19th Century",
    readingTime: "~2 minutes",
    content: `O Captain! my Captain! our fearful trip is done,
The ship has weather’d every rack, the prize we sought is won,
The port is near, the bells I hear, the people all exulting,
While follow eyes the steady keel, the vessel grim and daring;
But O heart! heart! heart!
O the bleeding drops of red,
Where on the deck my Captain lies,
Fallen cold and dead.

O Captain! my Captain! rise up and hear the bells;
Rise up—for you the flag is flung—for you the bugle trills,
For you bouquets and ribbon’d wreaths—for you the shores a-crowding,
For you they call, the swaying mass, their eager faces turning;
Here Captain! dear father!
This arm beneath your head!
It is some dream that on the deck,
You’ve fallen cold and dead.

My Captain does not answer, his lips are pale and still,
My father does not feel my arm, he has no pulse nor will,
The ship is anchor’d safe and sound, its voyage closed and done,
From fearful trip the victor ship comes in with object won;
Exult O shores, and ring O bells!
But I, with mournful tread,
Walk the deck my Captain lies,
Fallen cold and dead.`,
    about: "This poem is about victory mixed with deep loss. The speaker celebrates that a long and dangerous journey is finally over. The ship has reached safety. The mission is complete. But at the same time, the “Captain” has died. The Captain represents Abraham Lincoln. The ship represents the United States. The “fearful trip” is the Civil War. So even though the country has won the war, the leader who guided them through it has been killed. The poem shows how success can feel empty when someone important is gone.",
    themes: ["Leadership", "Sacrifice", "Victory and loss", "Grief", "Patriotism", "Fatherhood"],
    literaryDevices: [
      {
        name: "Extended Metaphor",
        description: "The whole poem is one big metaphor. The ship stands for the country. The Captain stands for Lincoln. The voyage stands for the Civil War."
      },
      {
        name: "Repetition",
        description: "“O Captain! My Captain!” repeats to show emotion and disbelief."
      },
      {
        name: "Imagery",
        description: "Words like “bleeding drops of red” and “fallen cold and dead” create strong visual pictures."
      },
      {
        name: "Contrast",
        description: "The crowds are cheering, but the speaker is mourning. This contrast makes the sadness stronger."
      }
    ],
    whyItMatters: "This poem reminds us that progress often comes with sacrifice. It shows how people can celebrate a victory while still grieving. That feeling is still real today. Leaders still fall. Wars still end with mixed emotions. And sometimes, the person who guides everyone through a storm doesn’t get to enjoy the calm after. That emotional mix is why the poem still connects with readers."
  }
];

export const CLASSICS_STATS = {
  poetsCount: 154,
  poemsCount: 2480,
  goalPoets: 500,
  goalPoems: 10000
};
