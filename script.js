// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Chart.js configurations and data
const chartConfig = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
        legend: {
            position: 'bottom',
            labels: {
                padding: 20,
                usePointStyle: true
            }
        }
    }
};

// Hero Chart - Fraud vs Genuine Claims Overview
const heroCtx = document.getElementById('heroChart').getContext('2d');
new Chart(heroCtx, {
    type: 'doughnut',
    data: {
        labels: ['Genuine Claims', 'Fraudulent Claims'],
        datasets: [{
            data: [280, 78],
            backgroundColor: [
                'rgba(81, 207, 102, 0.8)',
                'rgba(255, 107, 107, 0.8)'
            ],
            borderColor: [
                'rgba(81, 207, 102, 1)',
                'rgba(255, 107, 107, 1)'
            ],
            borderWidth: 2
        }]
    },
    options: {
        ...chartConfig,
        plugins: {
            ...chartConfig.plugins,
            title: {
                display: true,
                text: 'Claims Distribution',
                color: 'white',
                font: {
                    size: 16,
                    weight: 'bold'
                }
            },
            legend: {
                ...chartConfig.plugins.legend,
                labels: {
                    ...chartConfig.plugins.legend.labels,
                    color: 'white'
                }
            }
        }
    }
});

// Region Chart
const regionCtx = document.getElementById('regionChart').getContext('2d');
new Chart(regionCtx, {
    type: 'bar',
    data: {
        labels: ['North', 'South', 'East', 'West'],
        datasets: [{
            label: 'Genuine Claims',
            data: [45, 120, 65, 50],
            backgroundColor: 'rgba(81, 207, 102, 0.8)',
            borderColor: 'rgba(81, 207, 102, 1)',
            borderWidth: 1
        }, {
            label: 'Fraudulent Claims',
            data: [12, 35, 18, 13],
            backgroundColor: 'rgba(255, 107, 107, 0.8)',
            borderColor: 'rgba(255, 107, 107, 1)',
            borderWidth: 1
        }]
    },
    options: {
        ...chartConfig,
        scales: {
            y: {
                beginAtZero: true,
                ticks: {
                    stepSize: 20
                }
            }
        }
    }
});

// Product Chart
const productCtx = document.getElementById('productChart').getContext('2d');
new Chart(productCtx, {
    type: 'pie',
    data: {
        labels: ['AC - Genuine', 'AC - Fraud', 'TV - Genuine', 'TV - Fraud'],
        datasets: [{
            data: [95, 25, 185, 53],
            backgroundColor: [
                'rgba(102, 126, 234, 0.8)',
                'rgba(255, 107, 107, 0.8)',
                'rgba(118, 75, 162, 0.8)',
                'rgba(255, 159, 64, 0.8)'
            ],
            borderColor: [
                'rgba(102, 126, 234, 1)',
                'rgba(255, 107, 107, 1)',
                'rgba(118, 75, 162, 1)',
                'rgba(255, 159, 64, 1)'
            ],
            borderWidth: 2
        }]
    },
    options: chartConfig
});

// Claim Value Chart
const valueCtx = document.getElementById('valueChart').getContext('2d');
new Chart(valueCtx, {
    type: 'scatter',
    data: {
        datasets: [{
            label: 'Genuine Claims',
            data: [
                {x: 1000, y: 1}, {x: 2500, y: 1}, {x: 5000, y: 1}, {x: 7500, y: 1},
                {x: 10000, y: 1}, {x: 15000, y: 1}, {x: 20000, y: 1}, {x: 25000, y: 1}
            ],
            backgroundColor: 'rgba(81, 207, 102, 0.6)',
            borderColor: 'rgba(81, 207, 102, 1)',
            pointRadius: 6
        }, {
            label: 'Fraudulent Claims',
            data: [
                {x: 2000, y: 0}, {x: 4000, y: 0}, {x: 8000, y: 0}, {x: 12000, y: 0},
                {x: 18000, y: 0}, {x: 25000, y: 0}, {x: 30000, y: 0}, {x: 35000, y: 0}
            ],
            backgroundColor: 'rgba(255, 107, 107, 0.6)',
            borderColor: 'rgba(255, 107, 107, 1)',
            pointRadius: 6
        }]
    },
    options: {
        ...chartConfig,
        scales: {
            x: {
                title: {
                    display: true,
                    text: 'Claim Value (INR)'
                },
                ticks: {
                    callback: function(value) {
                        return '₹' + value.toLocaleString();
                    }
                }
            },
            y: {
                title: {
                    display: true,
                    text: 'Claim Type'
                },
                min: -0.5,
                max: 1.5,
                ticks: {
                    stepSize: 1,
                    callback: function(value) {
                        return value === 1 ? 'Genuine' : value === 0 ? 'Fraud' : '';
                    }
                }
            }
        }
    }
});

// Service Center Chart
const serviceCtx = document.getElementById('serviceChart').getContext('2d');
new Chart(serviceCtx, {
    type: 'bar',
    data: {
        labels: ['SC-13', 'SC-05', 'SC-08', 'SC-12', 'SC-03'],
        datasets: [{
            label: 'Fraud Rate (%)',
            data: [45, 32, 28, 25, 20],
            backgroundColor: [
                'rgba(255, 107, 107, 0.8)',
                'rgba(255, 159, 64, 0.8)',
                'rgba(255, 206, 86, 0.8)',
                'rgba(75, 192, 192, 0.8)',
                'rgba(54, 162, 235, 0.8)'
            ],
            borderColor: [
                'rgba(255, 107, 107, 1)',
                'rgba(255, 159, 64, 1)',
                'rgba(255, 206, 86, 1)',
                'rgba(75, 192, 192, 1)',
                'rgba(54, 162, 235, 1)'
            ],
            borderWidth: 1
        }]
    },
    options: {
        ...chartConfig,
        indexAxis: 'y',
        scales: {
            x: {
                beginAtZero: true,
                max: 50,
                ticks: {
                    callback: function(value) {
                        return value + '%';
                    }
                }
            }
        }
    }
});

// Fraud Prediction Demo
const fraudForm = document.getElementById('fraudForm');
const resultContainer = document.getElementById('resultContainer');

// Simple fraud prediction logic based on insights from the project
function predictFraud(formData) {
    let fraudScore = 0;
    let reasons = [];
    
    // Region-based scoring
    if (formData.region === 'South') {
        fraudScore += 25;
        reasons.push('Higher fraud rate in Southern region');
    }
    
    // Product type scoring
    if (formData.productType === 'TV') {
        fraudScore += 10;
        reasons.push('TVs show higher fraud rates for personal use');
    }
    
    // Consumer profile scoring
    if (formData.consumerProfile === 'Personal') {
        fraudScore += 15;
        reasons.push('Personal use shows higher fraud rates');
    }
    
    // Claim value scoring
    const claimValue = parseInt(formData.claimValue);
    if (claimValue > 15000) {
        fraudScore += 20;
        reasons.push('High claim values correlate with fraud');
    } else if (claimValue > 10000) {
        fraudScore += 10;
        reasons.push('Moderate claim value risk');
    }
    
    // Product age scoring
    const productAge = parseInt(formData.productAge);
    if (productAge < 30) {
        fraudScore += 15;
        reasons.push('Very new products show higher fraud rates');
    } else if (productAge < 90) {
        fraudScore += 8;
        reasons.push('New products show moderate fraud rates');
    }
    
    // Call duration scoring
    const callDuration = parseInt(formData.callDuration);
    if (callDuration < 3) {
        fraudScore += 20;
        reasons.push('Short call duration indicates potential fraud');
    } else if (callDuration < 5) {
        fraudScore += 10;
        reasons.push('Brief call duration shows moderate risk');
    }
    
    // Purchase source scoring
    if (formData.purchasedFrom === 'Manufacturer') {
        fraudScore += 15;
        reasons.push('Manufacturer purchases show higher fraud rates');
    }
    
    // Random factor to simulate ML model uncertainty
    const randomFactor = Math.random() * 10 - 5;
    fraudScore += randomFactor;
    
    // Ensure score is between 0 and 100
    fraudScore = Math.max(0, Math.min(100, fraudScore));
    
    return {
        score: Math.round(fraudScore),
        isFraud: fraudScore > 50,
        reasons: reasons
    };
}

fraudForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Show loading state
    resultContainer.innerHTML = `
        <div class="result-placeholder">
            <div class="loading"></div>
            <p>Analyzing claim data...</p>
        </div>
    `;
    
    // Collect form data
    const formData = {
        region: document.getElementById('region').value,
        productType: document.getElementById('productType').value,
        consumerProfile: document.getElementById('consumerProfile').value,
        claimValue: document.getElementById('claimValue').value,
        productAge: document.getElementById('productAge').value,
        callDuration: document.getElementById('callDuration').value,
        purchasedFrom: document.getElementById('purchasedFrom').value
    };
    
    // Simulate API delay
    setTimeout(() => {
        const prediction = predictFraud(formData);
        
        const resultClass = prediction.isFraud ? 'fraud' : 'genuine';
        const resultIcon = prediction.isFraud ? 'fas fa-exclamation-triangle' : 'fas fa-check-circle';
        const resultTitle = prediction.isFraud ? 'High Fraud Risk Detected' : 'Genuine Claim';
        const resultDescription = prediction.isFraud 
            ? 'This claim shows characteristics commonly associated with fraudulent claims.'
            : 'This claim appears to be genuine based on the provided information.';
        
        resultContainer.innerHTML = `
            <div class="result-card ${resultClass}">
                <i class="${resultIcon}" style="font-size: 3rem; margin-bottom: 1rem;"></i>
                <h4>${resultTitle}</h4>
                <div class="confidence">${prediction.score}% Confidence</div>
                <p class="description">${resultDescription}</p>
                ${prediction.reasons.length > 0 ? `
                    <div style="margin-top: 1rem; text-align: left;">
                        <strong>Risk Factors:</strong>
                        <ul style="margin-top: 0.5rem; padding-left: 1rem;">
                            ${prediction.reasons.map(reason => `<li>${reason}</li>`).join('')}
                        </ul>
                    </div>
                ` : ''}
            </div>
        `;
    }, 1500);
});

// Form validation
fraudForm.addEventListener('input', function(e) {
    const input = e.target;
    const value = input.value.trim();
    
    if (input.hasAttribute('required') && !value) {
        input.style.borderColor = '#ff6b6b';
    } else {
        input.style.borderColor = '#e9ecef';
    }
});

// Animate elements on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.insight-card, .chart-card, .stat-card');
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Add some interactive hover effects
document.querySelectorAll('.insight-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Add click-to-copy functionality for stats
document.querySelectorAll('.stat-number').forEach(stat => {
    stat.style.cursor = 'pointer';
    stat.title = 'Click to copy';
    
    stat.addEventListener('click', function() {
        navigator.clipboard.writeText(this.textContent).then(() => {
            const originalText = this.textContent;
            this.textContent = 'Copied!';
            this.style.color = '#51cf66';
            
            setTimeout(() => {
                this.textContent = originalText;
                this.style.color = '';
            }, 1000);
        });
    });
});

