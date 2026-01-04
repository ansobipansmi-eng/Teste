// Fonction pour faire défiler vers une section
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// Animation au chargement de la page
document.addEventListener('DOMContentLoaded', function() {
    const cards = document.querySelectorAll('.tutorial-card, .feature-item');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        setTimeout(() => {
            card.style.transition = 'opacity 0.5s, transform 0.5s';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });
});

// Fonction pour les quiz (sera utilisée dans quiz.html)
function checkAnswer(questionId, correctAnswer) {
    const selectedOption = document.querySelector(`input[name="${questionId}"]:checked`);
    const resultDiv = document.getElementById(`result-${questionId}`);

    if (selectedOption) {
        if (selectedOption.value === correctAnswer) {
            resultDiv.innerHTML = '<span style="color: green;">Correct !</span>';
        } else {
            resultDiv.innerHTML = '<span style="color: red;">Incorrect. Essayez encore !</span>';
        }
    } else {
        resultDiv.innerHTML = '<span style="color: orange;">Veuillez sélectionner une réponse.</span>';
    }
}

// Fonction pour l'éditeur de code (sera utilisée dans code-editor.html)
function runCode() {
    const htmlCode = document.getElementById('html-editor').value;
    const cssCode = document.getElementById('css-editor').value;
    const jsCode = document.getElementById('js-editor').value;

    const outputFrame = document.getElementById('output-frame');
    const outputDoc = outputFrame.contentDocument || outputFrame.contentWindow.document;

    outputDoc.open();
    outputDoc.write(`
        <!DOCTYPE html>
        <html>
        <head>
            <style>${cssCode}</style>
        </head>
        <body>
            ${htmlCode}
            <script>${jsCode}</script>
        </body>
        </html>
    `);
    outputDoc.close();
}

// Fonction pour les exercices (sera utilisée dans exercises.html)
function checkExercise(exerciseId, expectedOutput) {
    const userCode = document.getElementById(`code-${exerciseId}`).value;
    const resultDiv = document.getElementById(`result-${exerciseId}`);

    // Simulation simple de vérification (dans un vrai projet, utiliser un environnement sécurisé)
    if (userCode.includes(expectedOutput)) {
        resultDiv.innerHTML = '<span style="color: green;">Exercice réussi !</span>';
    } else {
        resultDiv.innerHTML = '<span style="color: red;">Essayez encore. Vérifiez votre code.</span>';
    }
}
