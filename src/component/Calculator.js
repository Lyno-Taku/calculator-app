import React, { useState } from 'react'

function Calculator() {
	const [num1, setNum1] = useState('')
	const [num2, setNum2] = useState('')

	const sum = (Number(num1) || 0) + (Number(num2) || 0)

	return (
		<div id="calculator">
			<input
				name="num1"
				type="number"
				value={num1}
				onChange={e => setNum1(e.target.value)}
				placeholder="Type Number"
			/>
			<input
				name="num2"
				type="number"
				value={num2}
				onChange={e => setNum2(e.target.value)}
				placeholder="Type Number"
			/>
			<p>+</p>
			<p>=</p>
			<p>{sum}</p>
		</div>
	)
}

export default Calculator