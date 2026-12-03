import http from 'k6/http';
import { sleep, check } from 'k6';

export const options = {
    iterations: 50,
    thresholds: {
        http_req_duration: ['avg < 12', 'p(90) < 16', 'max < 18'],
        http_req_failed: ['rate < 0.01']
    }
}

export default function () {
    // Testes serão colocados aqui
    const url = 'http://localhost:3000/login';
    const payload = JSON.stringify({
        username: 'julio.lima',
        senha: '123456',
    });

    const params = {
        headers: {
            'Content-Type': 'application/json',
        },
    };

    const res = http.post(url, payload, params);

    check(res, {
        'Validar que o Status é 200': (r) => r.status === 200,
        'Validar que o Token é string': (r) => typeof(r.json().token) == 'string'
    })
    //console.log(resposta)
    // Sleep for 1 second to simulate real-world usage
    sleep(1);
}