let a1=document.querySelector('.c1');
let a2=document.querySelector('.c2');
let a3=document.querySelector('.a1');
let a4=document.querySelector('.c4');
let a5=document.querySelector('.c6');
let a6=document.querySelector('.c3');
let a7=document.querySelector('.a5');
let a8=document.querySelector('.o1');
let a9=document.querySelector('.a2');
let a10=document.querySelector('.c15');
let a11=document.querySelector('.c17');
let a12=document.querySelector('.c19');
let a13=document.querySelector('.c13');
let a14=document.querySelector('.c8');
let a15=document.querySelector('.a3');
let a16=document.querySelector('.q1');
let a17=document.querySelector('.c10');
let a18=document.querySelector('.c9');
let a19=document.querySelector('.h1');
let a20=document.querySelector('.c12');
let a21=document.querySelector('.c22');
let a22=document.querySelector('.c27');
let a23=document.querySelector('.t1');
let a24=document.querySelector('.w1');
a6.addEventListener('click',function(){
    a1.style.backgroundColor="rgb(5, 5, 27)";
    a2.style.backgroundColor="transparent";
    a8.style.color="whitesmoke";
    a6.style.color="whitesmoke";
    a7.style.color="whitesmoke";
    a4.style.backgroundColor="rgb(46, 46, 91)";
    a4.style.boxShadow="0px 1px 2px rgb(46, 46, 91)";
    a3.style.backgroundColor="rgb(46, 46, 91)";
    a3.style.boxShadow="0px 1px 2px rgb(46, 46, 91)"
    a9.style.color="whitesmoke";
    a5.style.color="whitesmoke";
    a10.style.color="whitesmoke";
    a11.style.color="whitesmoke";
    a12.style.color="whitesmoke";
    a14.style.color="whitesmoke";
    a23.style.color="whitesmoke";
    a13.style.backgroundColor="rgb(14, 14, 35)";
    a16.style.color="whitesmoke";
    a6.style.scale="0";
    a7.style.scale="1";
    a7.style.pointerEvents="auto";
    a6.style.pointerEvents="none";
    console.log("hello everyone");}
);
a7.addEventListener('click',function(){
    a1.style.backgroundColor="rgb(214, 213, 213)";
    a2.style.backgroundColor="transparent";
    a3.style.backgroundColor="whitesmoke";
    a3.style.boxShadow="0px 6px 4px rgb(168, 161, 161)";
    a4.style.backgroundColor="whitesmoke";
    a4.style.boxShadow="0px 9px 4px rgb(168, 161, 161)";
    a4.style.color="grey";
    a5.style.color="grey";
    a6.style.color="rgb(98, 96, 96)";
    a7.style.color="grey";
    a8.style.color="rgb(23, 74, 118)";
    a9.style.color="grey";
    a9.style.backgroundColor="transparent";
    a10.style.color="black";
    a11.style.color="black";
    a12.style.color="black";
    a13.style.backgroundColor="rgba(234, 233, 233, 0.81)";
    a14.style.color="black";
    a16.style.color="black";
    a23.style.color="grey";
    a6.style.scale="1";
    a7.style.scale="0";
    a6.style.pointerEvents="auto";
    a7.style.pointerEvents="none";
    console.log("hello everyone");
});
a9.addEventListener('input',function()
{
    if(a9.value!=0)
    a16.style.scale="1";
    else
    a16.style.scale="0";
})
a16.addEventListener('click',function()
{
    a9.value="";
    a16.style.scale="0";
})
a15.addEventListener('click',function(){
    retrieve();
    async function retrieve()
    {
        let url="https://api.github.com/users/";
        let response=await fetch(url+a9.value);
        let data=await response.json();
        console.log(data);
        if(data?.message=="Not Found")
        {
            console.log("hello");
            a24.style.scale="1";
                setTimeout(function(){
                 a24.style.scale="0";   
                },2000)
        }
        else{
            update(data);
        }

    }
})
function update(data)
{
    a14.innerText=data?.name;
    a17.innerText=data?.login;
    a18.innerText=data?.created_at;
    a19.src=data?.avatar_url;
    a20.innerText=data?.bio;
    a10.innerText=data?.public_repos;
    a11.innerText=data?.followers;
    a12.innerText=data?.following;
    a21.innerText=data?.location;
    if(a21.innerText=="")
    {
        a21.innerText="Not Available";
    }
    a22.innerText=data?.twitter_username;
    if(a22.innerText=="")
    {
        a22.innerText="Not Available";
        a23.style.pointerEvents="none";
    }
    else{
        a23.style.pointerEvents="auto";
    }

}
a17.addEventListener('click',function(){
    a17.href="https://github.com/"+a9.value;
})
a23.addEventListener('click',function(){
    a23.href="https://twitter.com/"+a22.innerText;
})
retrieve();
async function retrieve()
{
    let url="https://api.github.com/users/";
    a9.value="thepranaygupta";
    let response=await fetch(url+a9.value);
    let data=await response.json();
    console.log(data);
    update(data);

}
function update(data)
{
    a14.innerText=data?.name;
    a17.innerText=data?.login;
    a18.innerText=data?.created_at;
    a19.src=data?.avatar_url;
    a20.innerText=data?.bio;
    a10.innerText=data?.public_repos;
    a11.innerText=data?.followers;
    a12.innerText=data?.following;
    a21.innerText=data?.location;
    if(a21.innerText=="")
    {
        a21.innerText="Not Available";
    }
    a22.innerText=data?.twitter_username;
    if(a22.innerText=="")
    {
        a22.innerText="Not Available";
        a23.style.pointerEvents="none";
    }
    else{
        a23.style.pointerEvents="auto";
    }

}