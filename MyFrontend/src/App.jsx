import { useState } from "react";
import Signup from "./Signup";

function App()
{
	const [page, setPage] = useState("home");

	if (page === "signup")
	{
		return <Signup setPage={setPage} />;
	}

	return (
		<div style={{ padding: "20px" }}>
		<h1>Welcome to the Sample App</h1>

		<ul>
			<li>
				<button onClick={() => setPage("home")}>Home</button>
			</li>
			<li>
				<button onClick={() => setPage("signup")}>Sign Up</button>
			</li>
		</ul>

		<img
			src="https://t3.ftcdn.net/jpg/05/23/04/00/240_F_523040057_JYMTxoQGquklUthNLLjspI7ldR1hrFlH.jpg"
			alt="Sample"
			style={{ marginTop: "20px" }}
		/>
		</div>
	);
}

export default App;