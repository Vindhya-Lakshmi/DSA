function countVowelsAndConsosnents(str){
    let vowelsCount = 0;
    let consonentsCount = 0;
    let vowels = {a:true,e:true,i:true,o:true,u:true};
    for(let i=0;i<str.length;i++){
        if(vowels[str[i]]){
            vowelsCount++;
        }else{
            consonentsCount++;
        }
    }
    return { vowels: vowelsCount, consonants: consonentsCount };
}

console.log(countVowelsAndConsosnents("hello"));