let num = 1221

let reverseNumber = 0
while(num>0){
  reverseNumber = (reverseNumber * 10) + (num%10)
  console.log(num%10, num)
  num =Math.floor(num / 10) 
}

console.log(reverseNumber)