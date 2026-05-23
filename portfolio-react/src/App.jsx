import { useState } from "react";
import "./App.css";

function App() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    brandName: "",
    websiteType: "portfolio",
    budget: "medium",
    deadline: "",
    goal: "",
    features: {
      contactForm: false,
      animations: false,
      seo: false,
      blog: false,
      booking: false,
    },
  });

  const [result, setResult] = useState(null);

  function handleInputChange(event) {
    const { name, value } = event.target;

    setFormData((previousData) => {
      return {
        ...previousData,
        [name]: value,
      };
    });
  }

  function handleFeatureChange(event) {
    const { name, checked } = event.target;

    setFormData((previousData) => {
      return {
        ...previousData,
        features: {
          ...previousData.features,
          [name]: checked,
        },
      };
    });
  }

  function calculateComplexity() {
    const selectedFeatures = Object.values(formData.features).filter(Boolean).length;

    if (selectedFeatures <= 1 && formData.websiteType === "landing") {
      return "Simple";
    }

    if (selectedFeatures <= 3) {
      return "Medium";
    }

    return "Advanced";
  }

  function generateRecommendation() {
    const selectedFeatures = Object.entries(formData.features)
      .filter(([_, isSelected]) => isSelected)
      .map(([featureName]) => featureName);

    const complexity = calculateComplexity();

    let suggestedPages = 3;

    if (formData.websiteType === "landing") {
      suggestedPages = 1;
    }

    if (formData.websiteType === "business") {
      suggestedPages = 5;
    }

    if (formData.websiteType === "shop") {
      suggestedPages = 7;
    }

    return {
      name: formData.name,
      brandName: formData.brandName || "your brand",
      websiteType: formData.websiteType,
      budget: formData.budget,
      deadline: formData.deadline || "not specified",
      goal: formData.goal || "not specified",
      selectedFeatures,
      complexity,
      suggestedPages,
      summary: 'Hi ${formData.name || "there"}, based on your answers, ${formData.brandName || "your brand"} needs a ${formData.websiteType} website with ${complexity.toLowerCase()} complexity.',
    };
  }

  async function handleSubmit(event) {
  event.preventDefault();

  try {
    const response = await fetch("http://localhost:3000/api/briefs", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    const data = await response.json();

    if (data.success) {
      setResult({
        ...data.recommendation,
        name: formData.name,
        brandName: formData.brandName || "your brand",
        websiteType: formData.websiteType,
        budget: formData.budget,
        deadline: formData.deadline || "not specified",
        goal: formData.goal || "not specified",
        suggestedPages: generateRecommendation().suggestedPages,
      });
    }
  } catch (error) {
    console.log("Error sending data to backend:", error);
    alert("Something went wrong. Backend might not be running.");
  }
}

  return (
    <div className="app">
      <header className="navbar">
        <div className="logo">YourName.dev</div>

        <nav>
          <a href="#home">Home</a>
          <a href="#brief">Project Brief</a>
          <a href="#projects">Projects</a>
        </nav>
      </header>

      <main>
        <section id="home" className="hero">
          <div className="hero-content">
            <p className="eyebrow">React Portfolio App</p>
            <h1>Build smarter websites with clean data-driven forms.</h1>
            <p>
              This is a React version of your portfolio website. Users can submit
              project details, and the app generates a simple recommendation.
            </p>

            <a className="primary-button" href="#brief">
              Start Project Brief
            </a>
          </div>

          <div className="hero-card">
            <h3>What this app does</h3>
            <ul>
              <li>Collects user data</li>
              <li>Stores form values in React state</li>
              <li>Processes the data</li>
              <li>Shows an output to the user</li>
              <li>Ready for backend connection</li>
            </ul>
          </div>
        </section>
        
        <section id="brief" className="brief-section">
          <div className="section-heading">
            <p className="eyebrow">Interactive Form</p>
            <h2>Project Brief Generator</h2>
            <p>
              Fill in the details and React will generate a simple project
              recommendation.
            </p>
          </div>

          <div className="brief-layout">
            <form className="brief-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label>Your Name</label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Ali"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Your Email</label>
                  <input
                    type="email"
                    name="email"
                    placeholder="ali@email.com"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Business / Brand Name</label>
                <input
                  type="text"
                  name="brandName"
                  placeholder="My Creative Studio"
                  value={formData.brandName}
                  onChange={handleInputChange}
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Website Type</label>
                  <select
                    name="websiteType"
                    value={formData.websiteType}
                    onChange={handleInputChange}
                  >
                    <option value="landing">Landing Page</option>
                    <option value="portfolio">Portfolio</option>
                    <option value="business">Business Website</option>
                    <option value="shop">Small Online Shop</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Budget</label>
                  <select
                    name="budget"
                    value={formData.budget}
                    onChange={handleInputChange}
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label>Deadline</label>
                <input
                  type="date"
                  name="deadline"
                  value={formData.deadline}
                  onChange={handleInputChange}
                />
              </div>

              <div className="form-group">
                <label>Main Goal</label>
                <textarea
                  name="goal"
                  placeholder="Example: I want more clients to contact me."
                  value={formData.goal}
                  onChange={handleInputChange}
                  rows="4"
                />
              </div>

              <div className="form-group">
                <label>Features</label>

                <div className="feature-grid">
                  <label>
                    <input
                      type="checkbox"
                      name="contactForm"
                      checked={formData.features.contactForm}
                      onChange={handleFeatureChange}
                    />
                    Contact Form
                  </label>

                  <label>
                    <input
                      type="checkbox"
                      name="animations"
                      checked={formData.features.animations}
                      onChange={handleFeatureChange}
                    />
                    Animations
                    </label>

                  <label>
                    <input
                      type="checkbox"
                      name="seo"
                      checked={formData.features.seo}
                      onChange={handleFeatureChange}
                    />
                    SEO Setup
                  </label>

                  <label>
                    <input
                      type="checkbox"
                      name="blog"
                      checked={formData.features.blog}
                      onChange={handleFeatureChange}
                    />
                    Blog
                  </label>

                  <label>
                    <input
                      type="checkbox"
                      name="booking"
                      checked={formData.features.booking}
                      onChange={handleFeatureChange}
                    />
                    Booking System
                  </label>
                </div>
              </div>

              <button className="primary-button" type="submit">
                Generate Recommendation
              </button>
            </form>

            <aside className="result-card">
              {!result ? (
                <>
                  <p className="eyebrow">Output</p>
                  <h3>Your recommendation will appear here.</h3>
                  <p>
                    After submit, React will process the form data and show a
                    custom result.
                  </p>
                </>
              ) : (
                <>
                  <p className="eyebrow">Generated Result</p>
                  <h3>{result.summary}</h3>

                  <div className="result-list">
                    <p>
                      <strong>Website Type:</strong> {result.websiteType}
                    </p>
                    <p>
                      <strong>Complexity:</strong> {result.complexity}
                    </p>
                    <p>
                      <strong>Suggested Pages:</strong> {result.suggestedPages}
                    </p>
                    <p>
                      <strong>Budget:</strong> {result.budget}
                    </p>
                    <p>
                      <strong>Deadline:</strong> {result.deadline}
                    </p>
                    <p>
                      <strong>Goal:</strong> {result.goal}
                    </p>
                    <p>
                      <strong>Selected Features:</strong>{" "}
                      {result.selectedFeatures.length > 0
                        ? result.selectedFeatures.join(", ")
                        : "No extra features selected"}
                    </p>
                  </div>

                  <div className="next-step">
                    Next step: send this data to a Node.js + Express backend.
                  </div>
                </>
              )}
            </aside>
          </div>
        </section>

        <section id="projects" className="projects-section">
          <div className="section-heading">
            <p className="eyebrow">Portfolio</p>
            <h2>Example Projects</h2>
          </div>

          <div className="project-grid">
            <article className="project-card">
              <h3>Modern Portfolio</h3>
              <p>A clean personal website built with React components.</p>
            </article>

            <article className="project-card">
              <h3>Business Landing Page</h3>
              <p>A simple website for collecting leads and client requests.</p>
            </article>

            <article className="project-card">
              <h3>Project Brief Tool</h3>
              <p>A form-based tool that processes user data and returns output.</p>
            </article>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;