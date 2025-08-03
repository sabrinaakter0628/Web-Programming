// Exercise 1: Identify Empty Entries
function isFieldMissing(input) {
    input = input.trim();
    return input === "" ? "Missing" : "OK";
}

console.log("Exercise 1:");
console.log(isFieldMissing(""));
console.log(isFieldMissing("   "));
console.log(isFieldMissing("John Doe"));


// Exercise 2: Extract Skill Tags
function extractSkills(skillsString) {
    return skillsString.split(",").map(skill => skill.trim().toLowerCase());
}

console.log("\nExercise 2:");
console.log(extractSkills("JavaScript, Python,  HTML,css  ,   node.js "));


// Exercise 3: Format Candidate Initials
function getInitials(fullName) {
    const parts = fullName.split(" ");
    const initials = parts
        .filter(part => !(part.length === 2 && part.endsWith(".")))
        .map(part => part[0].toUpperCase());
    return initials.join(".") + ".";
}

console.log("\nExercise 3:");
console.log(getInitials("Sadia K. Rahman"));
console.log(getInitials("Hasibul Islam"));


// Exercise 4: Title Case the Resume Headline
function formatHeadline(headline) {
    return headline
        .toLowerCase()
        .split(" ")
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
}

console.log("\nExercise 4:");
console.log(formatHeadline("full stack DEVELOPER & javascript ENTHUSIAST"));


// Exercise 5: Top N Preferred Locations
function preferredLocations(locationsArray, n = 1) {
    if (n < 0) return [];
    return locationsArray.slice(0, n);
}

console.log("\nExercise 5:");
console.log(preferredLocations(["Dhaka", "Sylhet", "Barisal"], 2));

console.log(preferredLocations(["Dhaka"], -1));


// Exercise 6: Find Skill Pair
function findSkillPair(skills, targetLength) {
    for (let i = 0; i < skills.length - 1; i++) {
        if ((skills[i].length + skills[i+1].length) === targetLength) {
            return [i, i+1];
        }
    }
    return null;
}

console.log("\nExercise 6:");
console.log(findSkillPair(["java", "python", "js", "html"], 10));


// Exercise 7: Rearrange Skill by Priority
function rearrangeSkill(skills, fromIndex, toIndex) {
    const skill = skills.splice(fromIndex, 1)[0];
    skills.splice(toIndex, 0, skill);
    return skills;
}

console.log("\nExercise 7:");
console.log(rearrangeSkill(["html", "css", "js", "react"], 0, 2));


// Exercise 8: Clean and Analyze Resume
function analyzeResume(candidate) {
    const cleaned = {
        name: candidate.name.trim(),
        email: candidate.email.trim() === "" ? "Missing" : candidate.email.trim(),
        skills: extractSkills(candidate.skills),
        headline: formatHeadline(candidate.headline),
    };
    return cleaned;
}

const candidate = {
    name: "  Nahid Islam ",
    email: "    ",
    skills: "JavaScript, Python,  HTML,css  ,   node.js ",
    headline: " aspiring FULLSTACK developer  ",
    projects: ["ecommerce", "gamebot", "portfolio", "chatapp"]
};

console.log("\nExercise 8:");
console.log(analyzeResume(candidate));