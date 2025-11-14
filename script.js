

const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('nav');

if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
}

document.addEventListener('click', (e) => {
    if (navMenu && navMenu.classList.contains('active') && !e.target.closest('nav') && !e.target.closest('.menu-toggle')) {
        navMenu.classList.remove('active');
    }
});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 70,
                behavior: 'smooth'
            });
        }
    });
});

// AI Assistant Integration
const aiAssistant = {
    initialized: false,
    weatherData: null,
    soilData: null,
    marketData: null,
    cropRecommendations: [],
    diseaseDetections: [],
    
    init: function() {
        if (this.initialized) return;
        
        // Show AI assistant icon in the corner
        this.createAssistantIcon();
        
        // Initialize AI services
        this.loadAIServices();
        
        this.initialized = true;
        
        // Check if we're on specific pages and load relevant AI features
        this.loadPageSpecificFeatures();
        
        console.log('AI Assistant initialized');
    },
    
    createAssistantIcon: function() {
        const assistantIcon = document.createElement('div');
        assistantIcon.classList.add('ai-assistant-icon');
        assistantIcon.innerHTML = '<i class="fas fa-robot"></i>';
        
        const assistantPopup = document.createElement('div');
        assistantPopup.classList.add('ai-assistant-popup');
        assistantPopup.innerHTML = `
            <div class="assistant-header">
                <h3>AI Assistant</h3>
                <button class="close-assistant" type="button"><i class="fas fa-times"></i></button>
            </div>
            <div class="assistant-body">
                <div class="assistant-messages">
                    <div class="assistant-message">
                        Hello! I'm your farming assistant. How can I help you today?
                    </div>
                </div>
                <div class="assistant-input-container">
                    <input type="text" class="assistant-input" placeholder="Ask me anything...">
                    <button class="assistant-send" type="button"><i class="fas fa-paper-plane"></i></button>
                </div>
            </div>
        `;
        
        document.body.appendChild(assistantIcon);
        document.body.appendChild(assistantPopup);
        
        assistantIcon.addEventListener('click', () => {
            assistantPopup.classList.toggle('active');
        });
        
        const closeBtn = assistantPopup.querySelector('.close-assistant');
        if (closeBtn) {
            closeBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                assistantPopup.classList.remove('active');
            });
        }
        
        const sendBtn = assistantPopup.querySelector('.assistant-send');
        const inputField = assistantPopup.querySelector('.assistant-input');
        const messagesContainer = assistantPopup.querySelector('.assistant-messages');
        
        if (sendBtn && inputField) {
            sendBtn.addEventListener('click', (e) => {
                e.preventDefault();
                if (inputField.value.trim() !== '') {
                    this.handleUserQuery(inputField.value, messagesContainer);
                    inputField.value = '';
                }
            });
            
            inputField.addEventListener('keypress', (e) => {
                if (e.key === 'Enter' && inputField.value.trim() !== '') {
                    this.handleUserQuery(inputField.value, messagesContainer);
                    inputField.value = '';
                }
            });
        }
    },
    
    handleUserQuery: function(query, container) {
        if (!query.trim()) return;
        
        // Add user message
        const userMessageEl = document.createElement('div');
        userMessageEl.classList.add('user-message');
        userMessageEl.textContent = query;
        container.appendChild(userMessageEl);
        
        // Process the query with AI
        setTimeout(() => {
            const response = this.processQuery(query);
            
            // Add AI response
            const aiMessageEl = document.createElement('div');
            aiMessageEl.classList.add('assistant-message');
            aiMessageEl.textContent = response;
            container.appendChild(aiMessageEl);
            
            // Scroll to bottom
            container.scrollTop = container.scrollHeight;
        }, 1000); // Simulated delay for AI processing
    },
    
    processQuery: function(query) {
        query = query.toLowerCase();
        
        // Simple rule-based responses
        if (query.includes('weather') || query.includes('forecast')) {
            return this.getWeatherInfo();
        } else if (query.includes('soil') || query.includes('soil health')) {
            return this.getSoilHealthInfo();
        } else if (query.includes('market') || query.includes('price') || query.includes('sell')) {
            return this.getMarketInfo();
        } else if (query.includes('crop') && (query.includes('recommend') || query.includes('suggest'))) {
            return this.getCropRecommendations();
        } else if (query.includes('disease') || query.includes('pest')) {
            return this.getDiseaseInfo();
        } else if (query.includes('hello') || query.includes('hi')) {
            return "Hello! I'm your farming assistant. How can I help you with your agricultural needs today?";
        } else {
            return "I'm here to help with soil analysis, crop recommendations, disease detection, weather forecasts, and market prices. Could you please be more specific about what you need?";
        }
    },
    
    
    loadAIServices: function() {
        // In a real implementation, these would connect to actual AI services
        // Simulated data for demo purposes
        this.weatherData = {
            forecast: "Sunny with occasional showers expected this week. Average temperature 28°C.",
            rainfall_prediction: "60% chance of rain in the next 3 days",
            temperature_trend: "Temperatures will remain stable around 28°C"
        };
        
        this.soilData = {
            health: "Good",
            ph: 6.8,
            nitrogen: "Medium",
            phosphorus: "High",
            potassium: "Medium",
            organic_matter: "7%",
            recommendations: "Consider adding nitrogen-rich fertilizers for optimal growth"
        };
        
        this.marketData = {
            trends: [
                { crop: "Wheat", price: "₹2,200/quintal", trend: "Rising" },
                { crop: "Rice", price: "₹1,950/quintal", trend: "Stable" },
                { crop: "Soybean", price: "₹3,800/quintal", trend: "Rising" },
                { crop: "Cotton", price: "₹6,100/quintal", trend: "Falling" }
            ],
            nearby_markets: [
                "Pune Agricultural Market (32km)",
                "Solapur Grain Market (48km)",
                "Mumbai Wholesale Market (120km)"
            ]
        };
        
        this.cropRecommendations = [
            "Based on your soil health and current season: Wheat, Soybean, or Chickpeas",
            "For maximum profit considering market trends: Soybean or Wheat",
            "For sustainable farming rotation: Consider legumes like Chickpeas or Mung Beans"
        ];
    },
    
    getWeatherInfo: function() {
        return `Current Weather Info: ${this.weatherData.forecast} ${this.weatherData.rainfall_prediction}. This information helps you plan irrigation and field work appropriately.`;
    },
    
    getSoilHealthInfo: function() {
        return `Soil Analysis: pH ${this.soilData.ph}, Nitrogen: ${this.soilData.nitrogen}, Phosphorus: ${this.soilData.phosphorus}, Potassium: ${this.soilData.potassium}. ${this.soilData.recommendations}`;
    },
    
    getMarketInfo: function() {
        let response = "Current Market Prices:\n";
        this.marketData.trends.forEach(crop => {
            response += `${crop.crop}: ${crop.price} (${crop.trend})\n`;
        });
        response += "\nNearby Markets: " + this.marketData.nearby_markets.join(", ");
        return response;
    },
    
    getCropRecommendations: function() {
        return `AI Crop Recommendations based on your soil, weather, and market conditions:\n${this.cropRecommendations.join("\n")}`;
    },
    
    getDiseaseInfo: function() {
        return "To detect crop diseases, please upload a photo of the affected plant on the Crop Doctor page. Our AI will analyze it and provide treatment recommendations.";
    },
    
    loadPageSpecificFeatures: function() {
        const currentPage = window.location.pathname.split('/').pop();
        
        if (currentPage === 'crop-doctor.html' || currentPage.includes('crop-doctor')) {
            this.enhanceCropDoctorWithAI();
        } else if (currentPage === 'soil-testing.html' || currentPage.includes('soil-testing')) {
            this.enhanceSoilTestingWithAI();
        } else if (currentPage === 'crop-calendar.html' || currentPage.includes('crop-calendar')) {
            this.enhanceCropCalendarWithAI();
        }
    },
    
    enhanceCropDoctorWithAI: function() {
        const uploadInput = document.getElementById('plant-image');
        if (!uploadInput) return;
        
        const previewImage = document.getElementById('image-preview');
        const diseaseResults = document.querySelector('.disease-results');
        
        uploadInput.addEventListener('change', function(e) {
            if (e.target.files && e.target.files[0]) {
                const reader = new FileReader();
                
                reader.onload = function(e) {
                    if (previewImage) {
                        previewImage.src = e.target.result;
                        previewImage.style.display = 'block';
                    }
                    
                    // Simulate AI analysis
                    setTimeout(() => {
                        if (diseaseResults) {
                            diseaseResults.innerHTML = `
                                <div class="result-item">
                                    <h3 class="disease-name">Leaf Blight</h3>
                                    <div class="disease-confidence">
                                        <div class="confidence-bar">
                                            <div class="confidence-level" style="width: 87%;"></div>
                                        </div>
                                        <span>87% Confidence</span>
                                    </div>
                                    <p class="disease-description">
                                        Leaf blight is a fungal disease that affects various crops, causing brown spots that eventually merge into larger necrotic areas.
                                    </p>
                                    <p class="treatment-header">AI Recommended Treatment:</p>
                                    <ul>
                                        <li>Apply copper-based fungicide every 7-10 days</li>
                                        <li>Ensure proper spacing between plants for better air circulation</li>
                                        <li>Remove and destroy infected plant material</li>
                                        <li>Avoid overhead irrigation to reduce leaf wetness</li>
                                    </ul>
                                    <p class="treatment-header">Prevention Strategy:</p>
                                    <ul>
                                        <li>Use disease-resistant varieties for future planting</li>
                                        <li>Implement crop rotation with non-susceptible crops</li>
                                        <li>Apply preventative fungicides during high-risk periods</li>
                                    </ul>
                                </div>
                            `;
                            diseaseResults.classList.add('active');
                        }
                    }, 2000);
                }
                
                reader.readAsDataURL(e.target.files[0]);
            }
        });
    },
    
    enhanceSoilTestingWithAI: function() {
        // Add AI soil recommendations based on soil test results
        const soilResultsContainer = document.querySelector('.soil-results-container');
        if (!soilResultsContainer) return;
        
        const aiRecommendationSection = document.createElement('div');
        aiRecommendationSection.classList.add('ai-recommendations');
        aiRecommendationSection.innerHTML = `
            <h3>AI Soil Recommendations</h3>
            <div class="recommendation-content">
                <p>Based on your soil analysis, our AI recommends:</p>
                <ul>
                    <li>Apply 120kg/hectare of NPK 10:26:26 fertilizer before sowing</li>
                    <li>Add organic matter to improve soil structure</li>
                    <li>Consider 20kg/hectare of micronutrient mixture</li>
                    <li>Suitable crops: Wheat, Soybean, Chickpeas</li>
                </ul>
                <button class="btn ai-recommendation-btn">Get Detailed Report</button>
            </div>
        `;
        
        soilResultsContainer.appendChild(aiRecommendationSection);
    },
    
    enhanceCropCalendarWithAI: function() {
        // Add AI optimized crop calendar
        const calendarContainer = document.querySelector('.calendar-container');
        if (!calendarContainer) return;
        
        const aiCalendarToggle = document.createElement('div');
        aiCalendarToggle.classList.add('ai-calendar-toggle');
        aiCalendarToggle.innerHTML = `
            <label class="switch">
                <input type="checkbox" id="ai-calendar-switch">
                <span class="slider round"></span>
            </label>
            <span>AI Optimized Calendar</span>
        `;
        
        calendarContainer.parentNode.insertBefore(aiCalendarToggle, calendarContainer);
        
        // Add event listener for the toggle
        const aiSwitch = document.getElementById('ai-calendar-switch');
        if (aiSwitch) {
            aiSwitch.addEventListener('change', function() {
                if (this.checked) {
                    // Show AI optimized calendar
                    calendarContainer.classList.add('ai-optimized');
                    
                    // Add AI optimization notice
                    if (!document.querySelector('.ai-optimization-notice')) {
                        const notice = document.createElement('div');
                        notice.classList.add('ai-optimization-notice');
                        notice.innerHTML = `
                            <i class="fas fa-robot"></i>
                            <p>Calendar optimized based on weather forecasts, soil conditions, and market trends</p>
                        `;
                        calendarContainer.parentNode.insertBefore(notice, calendarContainer);
                    }
                } else {
                    // Show regular calendar
                    calendarContainer.classList.remove('ai-optimized');
                    
                    // Remove AI optimization notice
                    const notice = document.querySelector('.ai-optimization-notice');
                    if (notice) {
                        notice.remove();
                    }
                }
            });
        }
    }
};

// Initialize AI Assistant
document.addEventListener('DOMContentLoaded', function() {
    aiAssistant.init();
});

// Add AI-driven supply chain connectivity
const supplyChainConnector = {
    init: function() {
        // Add supply chain integration buttons to relevant pages
        this.addSupplyChainFeatures();
    },
    
    addSupplyChainFeatures: function() {
        // Add a "Connect to Market" section to the home page
        const featuresSection = document.querySelector('.features');
        
        if (featuresSection) {
            const marketSection = document.createElement('div');
            marketSection.classList.add('market-section');
            marketSection.innerHTML = `
                <h2>Soil to Sale - Complete Ecosystem</h2>
                <div class="supply-chain-container">
                    <div class="supply-chain-stage">
                        <i class="fas fa-seedling"></i>
                        <h3>Smart Farming</h3>
                        <p>AI-driven recommendations for optimal crop selection and farming practices</p>
                    </div>
                    <div class="supply-chain-connector"></div>
                    <div class="supply-chain-stage">
                        <i class="fas fa-truck-moving"></i>
                        <h3>Logistics</h3>
                        <p>Connect with transporters and track your produce in real-time</p>
                    </div>
                    <div class="supply-chain-connector"></div>
                    <div class="supply-chain-stage">
                        <i class="fas fa-store"></i>
                        <h3>Marketplace</h3>
                        <p>Sell directly to buyers at best prices with price prediction</p>
                    </div>
                </div>
                <div class="ai-insight-container">
                    <h3><i class="fas fa-chart-line"></i> AI Market Insights</h3>
                    <p>Our AI predicts a 15% rise in wheat prices next month based on global trends</p>
                    <button class="btn market-insight-btn">View Detailed Forecast</button>
                </div>
            `;
            
            featuresSection.parentNode.insertBefore(marketSection, featuresSection.nextSibling);
        }
    }
};

// Initialize supply chain connector
document.addEventListener('DOMContentLoaded', function() {
    supplyChainConnector.init();
});

// Form validation
const loginForm = document.getElementById('login-form');
const registerForm = document.getElementById('register-form');

function validateForm(form) {
    if (!form) return;

    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const emailInput = form.querySelector('input[type="email"]');
        const passwordInput = form.querySelector('input[type="password"]');
        
        let isValid = true;
        
        // Simple email validation
        if (emailInput && !isValidEmail(emailInput.value)) {
            showError(emailInput, 'Please enter a valid email address');
            isValid = false;
            
        } else if (emailInput) {
            removeError(emailInput);
        }
        
        // Password validation 
        if (passwordInput && passwordInput.value.length < 6) {
            showError(passwordInput, 'Password must be at least 6 characters long');
            isValid = false;
        } else if (passwordInput) {
            removeError(passwordInput);
        }
        
        if (isValid) {
            // Simulate successful login/registration
            alert(form.id === 'login-form' ? 'Login successful!' : 'Registration successful!');
            form.reset();
            
            // If user registers or logs in, enable personalized AI recommendations
            if (typeof aiAssistant !== 'undefined') {
                // Add personalized welcome message
                setTimeout(() => {
                    const assistantPopup = document.querySelector('.ai-assistant-popup');
                    const messagesContainer = document.querySelector('.assistant-messages');
                    
                    if (assistantPopup && messagesContainer) {
                    
                        const userName = form.id 
                        === 'register-form' ? 
                            document.getElementById('register-name').value : 
                            'valued farmer';
                        
                        const welcomeMessage = document.createElement('div');
                        welcomeMessage.classList.add('assistant-message');
                        welcomeMessage.textContent = `Welcome ${userName}! I now have access to your farm data and can provide personalized recommendations. Ask me anything about your crops or soil!`;
                        
                        messagesContainer.appendChild(welcomeMessage);
                        assistantPopup.classList.add('active');
                    }
                }, 1000);
            }
        }
    });
}

function isValidEmail(email) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(email);
}

function showError(input, message) {
    const formGroup = input.parentElement;
    const errorElement = formGroup.querySelector('.error-message') || document.createElement('div');
    
    errorElement.className = 'error-message';
    errorElement.textContent = message;
    
    if (!formGroup.querySelector('.error-message')) {
        formGroup.appendChild(errorElement);
    }
    
    input.classList.add('error');
}

function removeError(input) {
    const formGroup = input.parentElement;
    const errorElement = formGroup.querySelector('.error-message');
    
    if (errorElement) {
        formGroup.removeChild(errorElement);
    }
    
    input.classList.remove('error');
}

// Initialize forms
validateForm(loginForm);
validateForm(registerForm); 