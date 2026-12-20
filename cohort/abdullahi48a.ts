interface CohortMember {
    name: string;
    location: string;
    goals: string[];
    githubUrl?: string;
}

const member: CohortMember = {
    name: "Abdullahi Mohamed Hassan",
    location: "Garissa, Kenya",
    goals: [
        "Become a skilled full-stack developer",
        "Build real-world software applications",
        "Improve my programming skills",
        "Collaborate with other developers"
    ],
    githubUrl: "https://github.com/abdullahi48a"
};

function introduce(member: CohortMember): string {
    return `Hi, my name is ${member.name}. I am from ${member.location}, and my goals are to ${member.goals.join(", ")}.`;
}

console.log(introduce(member));