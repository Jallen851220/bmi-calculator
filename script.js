document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('bmi-form');
    const resultContainer = document.getElementById('result-container');
    const bmiValueEl = document.getElementById('bmi-value');
    const bmiCategoryEl = document.getElementById('bmi-category');
    const bmiIndicator = document.getElementById('bmi-indicator');

    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const heightCm = parseFloat(document.getElementById('height').value);
        const weightKg = parseFloat(document.getElementById('weight').value);
        
        if (isNaN(heightCm) || isNaN(weightKg) || heightCm <= 0 || weightKg <= 0) {
            alert('請輸入有效的身高和體重數值！(Please enter valid height and weight values)');
            return;
        }

        // Calculate BMI (weight in kg / (height in m)^2)
        const heightM = heightCm / 100;
        const bmi = weightKg / (heightM * heightM);
        const roundedBmi = bmi.toFixed(1);

        displayResult(roundedBmi);
    });

    function displayResult(bmi) {
        // Unhide result container if hidden
        if (resultContainer.classList.contains('hidden')) {
            resultContainer.classList.remove('hidden');
        }
        
        // Add animation class
        resultContainer.classList.remove('animate-pop');
        void resultContainer.offsetWidth; // Trigger reflow to restart animation
        resultContainer.classList.add('animate-pop');

        // Animate counter
        animateValue(bmiValueEl, parseFloat(bmiValueEl.innerHTML) || 0, parseFloat(bmi), 1000);

        // Determine category and styling
        let category = '';
        let colorVar = '';
        let indicatorPosition = 0; // 0 to 100%

        const bmiVal = parseFloat(bmi);

        if (bmiVal < 18.5) {
            category = '體重過輕 (Underweight)';
            colorVar = 'var(--underweight)';
            // Map 10-18.5 to 0-25%
            indicatorPosition = Math.max(5, ((bmiVal - 10) / 8.5) * 25);
        } else if (bmiVal >= 18.5 && bmiVal < 24) {
            category = '正常範圍 (Normal)';
            colorVar = 'var(--normal)';
            // Map 18.5-24 to 25-50%
            indicatorPosition = 25 + (((bmiVal - 18.5) / 5.5) * 25);
        } else if (bmiVal >= 24 && bmiVal < 27) {
            category = '過重 (Overweight)';
            colorVar = 'var(--overweight)';
            // Map 24-27 to 50-75%
            indicatorPosition = 50 + (((bmiVal - 24) / 3) * 25);
        } else {
            category = '肥胖 (Obese)';
            colorVar = 'var(--obese)';
            // Map 27-40 to 75-100%
            indicatorPosition = Math.min(95, 75 + (((bmiVal - 27) / 13) * 25));
        }

        // Update DOM elements with a slight delay for better UX
        setTimeout(() => {
            bmiCategoryEl.textContent = category;
            bmiValueEl.style.color = colorVar;
            bmiCategoryEl.style.color = colorVar;
            bmiIndicator.style.left = `${indicatorPosition}%`;
            bmiIndicator.style.borderColor = colorVar;
        }, 150);
    }

    // Number counting animation
    function animateValue(obj, start, end, duration) {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            
            // Ease out expo for smooth decelerating animation
            const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
            
            const current = (start + easeProgress * (end - start)).toFixed(1);
            obj.innerHTML = current;
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    }
});
