<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Marianne Angrand</title>
<style>
body {
font-family: Arial, sans-serif;
margin: 0;
padding: 0;
box-sizing: border-box;
}
header {
background-color: #333;
color: white;
padding: 1em;
text-align: center;
}
nav {
display: flex;
justify-content: space-around;
background-color: #555;
Lionel Perret 8 / 16 lionel.perret@u-paris2.fr
padding: 0.5em;
}
nav a {
text-decoration: none;
color: white;
padding: 0.5em 1em;
border-radius: 4px;
transition: background-color 0.3s;
}
nav a:hover {
background-color: #777;
}
@media only screen and (max-width: 600px) {
nav {
flex-direction: column;
align-items: center;
}
nav a {
margin: 0.5em 0;
}
}
section {
padding: 2em;
}
footer {
background-color: #333;
color: white;
text-align: center;
padding: 1em;
position: fixed;
bottom: 0;
width: 100%;
}
</style>
</head>
<body>
<header>
<h1>Responsive Menu Example</h1>
</header>
<nav>
<a href="#home">Home</a>
<a href="#about">About</a>
<a href="#services">Services</a>
<a href="#contact">Contact</a>
</nav>
<section>
<h2>Content Goes Here</h2>
<p>This is a simple example of a responsive web page with a menu.</p>
</section>
Lionel Perret 9 / 16 lionel.perret@u-paris2.fr
<footer>
&copy; 2024 Your Website Name
</footer>
</body>
</html>