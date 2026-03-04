import { useState } from "react";

function Signup()
{
	const [formData, setFormData] = useState
	(
		{
			name: "",
			email: "",
			password: "",
			confirmation: ""
		}
	);

	const handleChange = (e) =>
	{
		setFormData
		(
			{
				...formData,
				[e.target.name]: e.target.value
			}
		);
	};

	const handleSubmit = async (e) =>
	{
		e.preventDefault();

		if (formData.password !== formData.confirmation)
			{
				alert("Passwords do not match!");
				return;
			}

		const response = await fetch("http://localhost:5000/api/users",
		{
			method: "POST",
			headers:
			{
				"Content-Type": "application/json"
			},
			body: JSON.stringify(
			{
				name: formData.name,
				email: formData.email,
				password: formData.password
			})
		});

		if (response.ok)
		{
			alert("User created successfully!");
		}
		else
		{
			alert("Error creating user.");
		}
	};

	return (
		<div style=
		{
			{
				minHeight: "100vh",
				backgroundColor: "#ffffff",
				display: "flex",
				justifyContent: "center",
				alignItems: "center",
				fontFamily: "Arial"
			}
		}>
		<div style=
		{
			{
			width: "400px",
			backgroundColor: "white",
			padding: "40px",
			borderRadius: "10px",
			boxShadow: "0px 4px 15px rgba(0,0,0,0.1)"
			}
		}>
			<h1 style={{ textAlign: "center", marginBottom: "30px" }}>
			Sign up
			</h1>

			<form onSubmit={handleSubmit}>
			<div style={{ marginBottom: "20px" }}>
				<label>Name</label>
				<input
				type="text"
				name="name"
				onChange={handleChange}
				style={inputStyle}
				/>
			</div>

			<div style={{ marginBottom: "20px" }}>
				<label>Email</label>
				<input
				type="email"
				name="email"
				onChange={handleChange}
				style={inputStyle}
				/>
			</div>

			<div style={{ marginBottom: "20px" }}>
				<label>Password</label>
				<input
				type="password"
				name="password"
				onChange={handleChange}
				style={inputStyle}
				/>
			</div>

			<div style={{ marginBottom: "30px" }}>
				<label>Confirmation</label>
				<input
				type="password"
				name="confirmation"
				onChange={handleChange}
				style={inputStyle}
				/>
			</div>

			<button
				type="submit"
				style=
				{
					{
						width: "100%",
						padding: "10px",
						borderRadius: "20px",
						border: "1px solid #999",
						backgroundColor: "#eee",
						cursor: "pointer"
					}
				}
			>
				Create my account
			</button>
			</form>
		</div>
		</div>
	);
}

const inputStyle =
{
	width: "100%",
	padding: "8px",
	marginTop: "5px",
	borderRadius: "5px",
	border: "1px solid #ccc"
};

export default Signup;