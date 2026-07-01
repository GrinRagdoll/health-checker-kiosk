const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbyzNZoYN14QzwKPoL3IfO5-VHEtTh1aohKWXl9H6BU5xJJAyPb-uTNTynWVbwDEfDBu/exec';

document.getElementById('bmiForm').addEventListener('submit', function(e) {
    e.preventDefault();

    // DOM Elements
    const nameInput = document.getElementById('name');
    const ageInput = document.getElementById('age');
    const sexInput = document.getElementById('sex');
    const weightInput = document.getElementById('weight');
    const heightInput = document.getElementById('height');
    
    const resultCard = document.getElementById('resultCard');
    const placeholderText = document.getElementById('placeholderText');
    const submitBtn = document.getElementById('submitBtn');


    const inputsToCheck = [
        { el: nameInput, label: 'Full Name' },
        { el: ageInput, label: 'Age' },
        { el: sexInput, label: 'Sex' },
        { el: weightInput, label: 'Weight' },
        { el: heightInput, label: 'Height' }
    ];

    let isFormValid = true;
    let errorMessages = [];

    inputsToCheck.forEach(item => {
        const val = item.el.value.trim();
        
        // Check for empty elements
        if (!val) {
            isFormValid = false;
            errorMessages.push(`${item.label} is required.`);
        } 
        // Numerical verification rules 
        else if (item.el.type === 'number') {
            const numVal = parseFloat(val);
            const min = parseFloat(item.el.min);
            const max = parseFloat(item.el.max);

            if (isNaN(numVal) || numVal <= 0) {
                isFormValid = false;
                errorMessages.push(`${item.label} must be a valid positive number.`);
            } else if (min && numVal < min) {
                isFormValid = false;
                errorMessages.push(`${item.label} cannot be less than ${min}.`);
            } else if (max && numVal > max) {
                isFormValid = false;
                errorMessages.push(`${item.label} cannot be greater than ${max}.`);
            }
        }
    });


    if (!isFormValid) {
        alert("Validation Failed:\n" + errorMessages.join("\n"));
        return; // Halt execution early
    }


    const name = nameInput.value.trim();
    const age = parseInt(ageInput.value);
    const sex = sexInput.value;
    const weight = parseFloat(weightInput.value);
    const heightCm = parseFloat(heightInput.value);


    const heightM = heightCm / 100;
    const bmi = +(weight / (heightM * heightM)).toFixed(1);

    let category = '';
    let message = '';
    let color = '';


    switch (true) {
        case (bmi < 18.5):
            category = 'Underweight';
            color = '#2980b9'; // Blue
            message = 'Consider consulting with a nutritionist to design a balanced, calorie-sufficient meal strategy.';
            break;
        case (bmi >= 18.5 && bmi <= 24.9):
            category = 'Normal';
            color = '#27ae60'; // Green
            message = 'Excellent profile! Maintain your current dietary habits, rest rhythms, and consistent activity track.';
            break;
        case (bmi >= 25.0 && bmi <= 29.9):
            category = 'Overweight';
            color = '#d35400'; // Orange
            message = 'Consider integrating additional aerobic conditioning alongside conscious adjustments to dietary portions.';
            break;
        default:
            category = 'Obese';
            color = '#c0392b'; // Red
            message = 'We highly encourage prioritizing a clinical consultation layout with health practitioners.';
    }

    // UI Rendering Execution Update Updates
    document.getElementById('resultName').innerText = `Report for: ${name}`;
    document.getElementById('resultBmiValue').innerText = bmi;
    document.getElementById('resultCategory').innerText = category;
    document.getElementById('resultMessage').innerText = message;
    
    resultCard.style.backgroundColor = color;
    placeholderText.classList.add('hidden');
    resultCard.classList.remove('hidden');

    // Prepare package for transmission backend database store logs
    const submissionData = { name, age, sex, weight, heightCm, bmi, category };
    
    // Trigger submission data record payload asynchronously
    recordSubmission(submissionData, submitBtn);
});

// 4. Data Transmitting Gateway: Fetch to external script context backend systems 
function recordSubmission(record, buttonEl) {
    

    buttonEl.disabled = true;
    buttonEl.innerText = "Saving Data...";

    fetch(APPS_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors', // Essential option flags preventing Cross-Origin browser blockers
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(record)
    })
    .then(() => {
        console.log('Record transmitted accurately to backend structures.');
    })
    .catch(err => {
        console.error('System synchronization issue logging structure updates:', err);
    })
    .finally(() => {
        buttonEl.disabled = false;
        buttonEl.innerText = "Check My BMI";
    });
}