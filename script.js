function volume_sphere(e) {
    //Write your code here

	e.preventDefault()

	let r = document.querySelector("#radius")
	let v = document.querySelector("#volume")
	let submit = document.querySelector("#submit")

	let rad = parseFloat(r.value)

	let formula = (4/3)*3.14*rad*rad*rad;
// alert(formula)
	v.value = formula

	
  
} 

window.onload = document.getElementById('MyForm').onsubmit = volume_sphere;
