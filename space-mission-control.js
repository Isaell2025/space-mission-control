// Task 1: Declare The Task Array and The Interval ID
let oneTimeTasks = [];
let monitoringTaskId;

// Task 2: Add One-Time Task Function
function addOneTimeTask(func, delay) {
	oneTimeTasks.push({ task: func, time: delay });
}

// Task 3: Run One-Time Tasks Function
function runOneTimeTasks() {
	for (let task of oneTimeTasks) {
		setTimeout(task.task, task.time);
	}
}

// Task 4: Start Monitoring Function
function startMonitoring() {
	console.log("Initiating space station monitoring system...");
	
	monitoringTaskId = setInterval(function() {
		console.log("Checking space station systems...");
		
		const oxygen = (Math.random() * 100).toFixed(1);
		const power = Math.random() > 0.15 ? "Normal" : "Warning";
		const comms = Math.random() > 0.1 ? "Online" : "Offline";
		console.log(`Oxygen: ${oxygen}% | Power: ${power} | Communications: ${comms}`);
	}, 2000);
}

// Task 5: Stop Monitoring Function
function stopMonitoring() {
	clearInterval(monitoringTaskId);
	console.log("Monitoring system has been stopped.");
}

// Task 6: Start Countdown Function
function startCountdown(duration) {
	let counter = duration;
	console.log(`Beginning countdown sequence from ${counter} seconds...`);
	
	const timer = setInterval(function() {
		counter--;
		
		if (counter > 0) {
			console.log(`Countdown: ${counter} seconds remaining`);
		} else {
			console.log("Liftoff! Mission launch successful!");
			clearInterval(timer);
		}
	}, 1000);
}

// Task 7: Schedule Pre-Launch Activities and Launch
function scheduleMission() {
	startMonitoring();
	
	addOneTimeTask(function() {
		console.log("System diagnostics completed successfully.");
	}, 4000);
	
	addOneTimeTask(stopMonitoring, 9000);
	
	addOneTimeTask(function() {
		startCountdown(10);
	}, 12000);
	
	runOneTimeTasks();
}

scheduleMission(); // Starts the mission.