function overlap(s1, s2){
    // Base case, s2 does not include the last character of s1.  
    // Therefore s2 can not overlap s1
    if(!s2.includes(s1[s1.length - 1])){
        return s1 + s2;
    }
    for(let i = 0; i<s1.length; i++){
        const sliced = s1.slice(i, s1.length );
        for(let j = 0; j < s2.length; j++){
            if (sliced[j] === undefined ) return s1.slice(0, i) + s2;
            else if(sliced[j] !== s2[j]) break;
            else if (j === s2.length - 2 && s1.length === s2.length  && sliced[j+1] === s2[j+1]) return s1;

        }
    }
    return s1 + s2;
}

function test (s1, s2, expected){
    const output = overlap(s1, s2);
    console.log("Overlap:" , output);
    if(output === expected) console.log("Test passed");
    else console.log("TEST FAILED");
}

test("honey", "milk", "honeymilk");
test("sweden", "denmark", "swedenmark");
test("dodge", "dodge", "dodge");
test("bees", "set", "beeset");
test("bee", "eat", "beeat");
test("bees", "eat", "beeseat");
test("eat", "eat", "eat");
test("tests", "smack", "testsmack");