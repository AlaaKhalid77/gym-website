document.getElementById('calc-btn').addEventListener('click', function() {
    let weight = parseFloat(document.getElementById('weight').value);
    let height = parseFloat(document.getElementById('height').value) / 100;
    let resultDiv = document.getElementById('bmi-result');

    if (weight > 0 && height > 0) {
        let bmi = (weight / (height * height)).toFixed(1);
        let message = '';

        if (bmi < 18.5) {
            message = `مؤشر الكتلة: ${bmi} (وزن أقل من الطبيعي)`;
            resultDiv.style.color = '#ffcc00';
        } else if (bmi >= 18.5 && bmi < 24.9) {
            message = `مؤشر الكتلة: ${bmi} (وزن مثالي ورائع!)`;
            resultDiv.style.color = '#00ff88';
        } else {
            message = `مؤشر الكتلة: ${bmi} (وزن زائد)`;
            resultDiv.style.color = '#ff4444';
        }

        resultDiv.textContent = message;
    } else {
        resultDiv.textContent = 'من فضلك أدخل بيانات صحيحة!';
        resultDiv.style.color = '#ff4444';
    }
});