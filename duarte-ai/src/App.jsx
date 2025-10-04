import { useState } from 'react';
import { MoonIcon, SunIcon } from 'lucide-react';

export default function App() {
	const [text, setText] = useState('');
	const handleinputChange = (e) => {
		setText(e.target.value);
	};
	const handleSubmit = (e) => {
		e.preventDefault();
		alert(text);
		setText('');
	};
	const [theme, setTheme] = useState('dark');

const handleThemeChange = (e) => {
   e.preventDefault();
   setTheme(theme === 'light' ? 'dark' : 'light');
}
	return (
		<div className={`min-h-screen flex items-center justify-center ${theme === 'light' ? 'bg-gray-100' : 'bg-gray-900'}`}>
			<div>
				<div className="bg-white p-10 rounded-md shadow-lg">
					<p className="text-4xl font-bold text-black">Duarte AI</p>
					<p className="text-md text-black">Your AI Assistant</p>
					<div className="mt-4">
						<input
							value={text}
							onChange={handleinputChange}
							type="text"
							className="border-1 border-black bg-white rounded-md"
						/>
						<button
							className="bg-pink-400 text-white p-2 m-2 rounded-md"
							onClick={handleSubmit}
						>
							Submit
						</button>
            
						<p className="text-black"> {text}</p>

						<button onClick={handleThemeChange}>

              {theme === 'light' ? <SunIcon /> : <MoonIcon />}</button>
					</div>
				</div>
			</div>
		</div>
	);
}
