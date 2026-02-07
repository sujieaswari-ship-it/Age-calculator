document.addEventListener('DOMContentLoaded', () => {
    const dobInput = document.getElementById('dob');
    const calculateBtn = document.getElementById('calculate-btn');
    const yearsDisplay = document.getElementById('years');
    const monthsDisplay = document.getElementById('months');
    const daysDisplay = document.getElementById('days');
    const errorMessage = document.getElementById('error-message');

    // Set max date to today
    const today = new Date();
    const todayString = today.toISOString().split('T')[0];
    dobInput.setAttribute('max', todayString);

    calculateBtn.addEventListener('click', calculateAge);

    function calculateAge() {
        const dobValue = dobInput.value;

        if (!dobValue) {
            showError('Please select a valid date.');
            return;
        }

        const dob = new Date(dobValue);
        const now = new Date();

        if (dob > now) {
            showError('Date of birth cannot be in the future.');
            return;
        }

        hideError();

        let years = now.getFullYear() - dob.getFullYear();
        let months = now.getMonth() - dob.getMonth();
        let days = now.getDate() - dob.getDate();

        // Adjust months and years
        if (months < 0 || (months === 0 && days < 0)) {
            years--;
            months += 12;
        }

        // Adjust days
        if (days < 0) {
            const lastMonth = new Date(now.getFullYear(), now.getMonth(), 0);
            days += lastMonth.getDate();
            months--;

            // Re-adjust months if it became negative after subtracting days
            if (months < 0) {
                months = 11;
                years--;
            }
        }

        // Staggered entry animations
        setTimeout(() => animateValue(yearsDisplay, years), 0);
        setTimeout(() => animateValue(monthsDisplay, months), 200);
        setTimeout(() => animateValue(daysDisplay, days), 400);
    }

    function animateValue(element, endValue) {
        // Reset element for animation
        element.style.opacity = '0';
        element.style.transform = 'translateY(10px)';
        element.style.transition = 'all 0.5s ease';

        requestAnimationFrame(() => {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        });

        let start = 0;
        const duration = 1500;
        const startTime = performance.now();

        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);

            // Ease out cubic
            const easedProgress = 1 - Math.pow(1 - progress, 3);

            const currentValue = Math.floor(easedProgress * endValue);
            element.textContent = currentValue;

            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                element.textContent = endValue;
            }
        }

        requestAnimationFrame(update);
    }

    function showError(message) {
        errorMessage.textContent = message;
        errorMessage.style.opacity = '1';

        // Reset results
        yearsDisplay.textContent = '-';
        monthsDisplay.textContent = '-';
        daysDisplay.textContent = '-';
    }

    function hideError() {
        errorMessage.style.opacity = '0';
    }
});
