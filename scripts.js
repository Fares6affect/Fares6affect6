"use strict";
window.addEventListener("DOMContentLoaded", () => {
    const prodTypeSelect = document.querySelector('select[name="prodType"]');
    const listOfSerDiv = document.getElementById('listofser');
    const checkboxesDiv = document.getElementById('checkboxes');
    const prodOptionsSelect = document.querySelector('select[name="prodOptions"]');
    const countInput = document.getElementById('Count');
    const serviceRadios = document.querySelectorAll('input[name="prodService"]');
    const totalPriceDiv = document.getElementById('totalPrice');

    listOfSerDiv.style.display = 'none';
    checkboxesDiv.style.display = 'none';

    prodTypeSelect.addEventListener('change', updateUIAndPrice);
    prodOptionsSelect.addEventListener('change', updatePrice);
    countInput.addEventListener('input', updatePrice);

    const propertyCheckboxes = document.querySelectorAll('#checkboxes input[type="checkbox"]');
    propertyCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', updatePrice);
    });

    serviceRadios.forEach(radio => {
        radio.addEventListener('change', updatePrice);
    });

    function updateUIAndPrice() {
        const selectedType = prodTypeSelect.value;

        switch (selectedType) {
            case '1':
                listOfSerDiv.style.display = 'none';
                checkboxesDiv.style.display = 'none';
                break;
            case '2':
                listOfSerDiv.style.display = 'block';
                checkboxesDiv.style.display = 'none';
                break;
            case '3':
                listOfSerDiv.style.display = 'none';
                checkboxesDiv.style.display = 'block';
                break;
        }

        updatePrice();
    }

    function updatePrice() {
        const selectedType = prodTypeSelect.value;
        const quantity = parseInt(countInput.value) || 1;

        let totalPrice = basePrices[selectedType];

        if (selectedType === '2') {
            const selectedOption = prodOptionsSelect.value;
            totalPrice += optionPrices[selectedOption] || 0;
        }

        if (selectedType === '3') {
            propertyCheckboxes.forEach(checkbox => {
                if (checkbox.checked) {
                    totalPrice += propertyPrices[checkbox.value] || 0;
                }
            });
        }

        serviceRadios.forEach(radio => {
            if (radio.checked) {
                totalPrice += servicePrices[radio.value] || 0;
            }
        });

        totalPrice *= quantity;

        totalPriceDiv.textContent = totalPrice;
    }
    updateUIAndPrice();
});

const basePrices = {
    '1': 100,
    '2': 150,
    '3': 200
};

const optionPrices = {
    'option1': 10,
    'option2': 20,
    'option3': 30
};

const propertyPrices = {
    'prop1': 5,
    'prop2': 10,
    'prop3': 15
};

const servicePrices = {
    'service1': 0,
    'service2': 50,
    'service3': 100
};