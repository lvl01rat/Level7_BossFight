//Declare my variables

var canvas;
var context;
var timer;
var interval;
var player;


	canvas = document.getElementById("canvas");
	context = canvas.getContext("2d");	

	player = new GameObject({x:100, y:canvas.height/2-100});

	shockwave = new GameObject({x: 1000, y: 4})
	shockwave.color = "#808080"
	shockwave.width = 1000;
	shockwave.height = 50;
	shockwave.x = 10110984903729807;

	platform0 = new GameObject();
		platform0.width = 2000;
		platform0.x = platform0.width/2;
		platform0.y = canvas.height - platform0.height/2;
		platform0.color = "#66ff33";
		
	goal = new GameObject({width:24, height:50, x:canvas.width-50, y:100, color:"#00ffff"});
	

	var fX = .85;
	var fY = .97;
	
	var gravity = 1;

	interval = 1000/60;
	timer = setInterval(animate, interval);
	dashing = false;

function animate()
{
	
	context.clearRect(0,0,canvas.width, canvas.height);	

	if(w && player.canJump && player.vy ==0)
	{
		player.canJump = false;
		player.vy += player.jumpHeight - 6;
		
	}

	if(l && !dashing && !player.canJump && !a && !d){
			player.vy -= 40;
			//fY = 0.7;
			//console.log("P works")
			setTimeout(function(){fY = 0.9; dashing = false}, 100);
			dashing = true;
			const audio = new Audio('dash.mp3')
			audio.play()
	}

	if(a)
	{
		
		player.vx += -player.ax * player.force;
		if(l && !dashing){
			player.vx += -60;
			fX = 0.7;
			//console.log("P works")
			setTimeout(function(){fX = 0.9; dashing = false}, 200);
			dashing = true;
			const audio = new Audio('dash.mp3')
			audio.play()
		}
	}
	
	if(d)
	{
		player.vx += player.ax * player.force;
		if(l && !dashing){
			player.vx += 60;
			fX = 0.7;
			//console.log("P works")
			setTimeout(function(){fX = 0.9; dashing = false}, 200);
			dashing = true;
			const audio = new Audio('dash.mp3')
			audio.play()
		}
		
	}

	

	if(s && player.jumpHeight)
	{
		player.vy += player.jumpHeight + 45;
	}

	// if(d && l && player.canJump)
	// {
	// 	player.vx += 60;
	// 	console.log(player.vx)
	// }
	player.vx *= fX;
	player.vy *= fY;
	
	player.vy += gravity;

	if(player.vy > 70)
	{
		player.vy = 70
	}
	
	player.x += Math.round(player.vx);
	player.y += Math.round(player.vy);
	

	while(platform0.hitTestPoint(player.bottom()) && player.vy >=0)
	{

		if (s && player.vy > gravity)
		{
			shockwave.x = player.x
			shockwave.y = player.y + player.height/2

			setTimeout(ResetShockwave, 100)
			
			console.log("shockwave")	
			
		}
		player.y--;
		player.vy = 0;
		player.canJump = true;
	}
	while(platform0.hitTestPoint(player.left()) && player.vx <=0)
	{
		player.x++;
		player.vx = 0;
	}
	while(platform0.hitTestPoint(player.right()) && player.vx >=0)
	{
		player.x--;
		player.vx = 0;
	}
	while(platform0.hitTestPoint(player.top()) && player.vy <=0)
	{
		player.y++;
		player.vy = 0;
	}
	
	
	//---------Objective: Treasure!!!!!!!---------------------------------------------------------------------------------------------------- 
	//---------Run this program first.
	//---------Get Creative. Find a new way to get your player from the platform to the pearl. 
	//---------You can do anything you would like except break the following rules:
	//---------RULE1: You cannot spawn your player on the pearl!
	//---------RULE2: You cannot change the innitial locations of platform0 or the goal! 
		
	if(player.hitTestObject(goal))
	{
		goal.y = 10000;
		context.textAlign = "center";
		context.drawText("You Win!!!", canvas.width/2, canvas.height/2);
	}
	
	
	platform0.drawRect();

	//Show hit points
	player.drawRect();
	goal.drawCircle();
	shockwave.drawRect();
}

function ResetShockwave()
{
	shockwave.x = 100000000000
}