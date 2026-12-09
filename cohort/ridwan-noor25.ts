interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const member: CohortMember = {
  name: "Ridwan Noor Mohammed",
  location: "Garissa, Kenya",
  goals: [
    "Become a full-stack software engineer",
    "Improve my TypeScript skills",
    "Build real-world software projects"
  ],
  githubUrl: "https://github.com/ridwan-noor25"
};

function introduce(member: CohortMember): string {
  return `My name is ${member.name}, from ${member.location}. My goals are to ${member.goals.join(", ")}.`;
}

console.log(introduce(member));
