document
	.querySelector('.header__toggle')
	.addEventListener('click', function () {
		document.querySelector('.header__list').classList.toggle('active')
		this.classList.toggle('active')
	})

	document.querySelector('.header__lang')
	.addEventListener('click', function (){
		document.querySelector('.header__select').classList.toggle('open')
		this.classList.toggle('open')
	})