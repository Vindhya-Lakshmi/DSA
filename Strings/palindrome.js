function palindrome(str){
    let rev = str.split('').reverse().join('');
    if(rev == str){
        return true
    }else{
        return false
    }
}

console.log(palindrome("racecar"));
console.log(palindrome("tamil"));