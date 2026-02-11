import {CategoryScale} from 'chart.js'; 
import Chart from 'chart.js/auto'
Chart.register(CategoryScale);
import { Bar } from 'react-chartjs-2';

export function ShowChart({ chartData }) {
    if (!chartData || chartData.length === 0) {
        return <div>No data to display</div>;
    }

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins:{
            legend: {
                position: 'top'
            },
            title: {
                display: true,
                text: 'Average Metrics by Country',
            },
        },
    };

    // Aggregate data by country
    const countryData = {};

    chartData.forEach(item => {
        const country = item.country || "Unknown";
        if (!countryData[country]) {
            countryData[country] = {
                intensity: 0,
                likelihood: 0,
                relevance: 0,
                count: 0
            };
        }
        countryData[country].intensity += item.intensity || 0;
        countryData[country].likelihood += item.likelihood || 0;
        countryData[country].relevance += item.relevance || 0;
        countryData[country].count += 1;
    });

    const labels = Object.keys(countryData);
    const intensities = labels.map(c => countryData[c].intensity / countryData[c].count);
    const likelihoods = labels.map(c => countryData[c].likelihood / countryData[c].count);
    const relevances = labels.map(c => countryData[c].relevance / countryData[c].count);

    const data = {
        labels,
        datasets: [
            {
                label: 'Intensity (Avg)',
                data: intensities,
                backgroundColor: 'rgba(255, 99, 132, 0.5)',
            },
            {
                label: 'Likelihood (Avg)',
                data: likelihoods,
                backgroundColor: 'rgba(53, 162, 235, 0.5)',
            },
            {
                label: 'Relevance (Avg)',
                data: relevances,
                backgroundColor: 'rgb(0,128,128)',
            }
        ],
    };
   
    return (
        <div style={{width: '100%', height: '100%'}}>
            <Bar options={options} data={data} />
        </div>
    )
}
