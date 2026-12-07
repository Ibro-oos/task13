const inputs = document.querySelectorAll('input');

inputs.forEach((element) => {
    element.oninput = async () => {
        try {
            const response = await fetch('converter.json');
            if (!response.ok) {
                throw new Error('Network error');
            }
            const data = await response.json();

            inputs.forEach((target) => {
                if (target === element) return;

                if (element.value === '') {
                    target.value = '';
                } else {
                    const inCoins = element.value * data[element.id];
                    target.value = (inCoins / data[target.id]).toFixed(2);
                }
            });
        } catch (error) {
            console.error('Ошибка в коде', error);
        }
    };
});