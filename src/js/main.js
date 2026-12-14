onload = () => {

	let header = document.getElementById("nav-header");

	document.onscroll = (e) =>{
		if(scrollY >= document.body.clientHeight*.6) header.classList.remove("-translate-y-22");		
		else header.classList.add("-translate-y-22");
	}

	// Yeah that's ugly and should not be here, but it's a trick to insert a title on icons (for hovering)
	document.querySelectorAll(".icon").forEach((el)=>{
		let title = el.className.match(/--.*]/)[0].slice(2,-1); 
		el.title = title[0].toUpperCase() + title.slice(1);
	});
}