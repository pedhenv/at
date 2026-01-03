// Função para calcular o relatório
function calcularRelatorio() {
    const metaVendas = parseFloat(document.getElementById('metaVendas').value) || 0;
    const metaApp = parseFloat(document.getElementById('metaApp').value) || 0; // Porcentagem (%)
    const metaCartoes = parseFloat(document.getElementById('metaCartoes').value) || 0;
    const meta0mais15 = parseFloat(document.getElementById('meta0mais15').value) || 0; // Nova meta
    const vendasHorario = parseFloat(document.getElementById('vendasHorario').value) || 0;
    const cuponsIdentificados = parseFloat(document.getElementById('cuponsIdentificados').value) || 0;
    const cuponsTotais = parseFloat(document.getElementById('cuponsTotais').value) || 0;
    const cartoesAtuais = parseFloat(document.getElementById('cartoesAtuais').value) || 0;
    const parcelado15 = parseFloat(document.getElementById('parcelado15').value) || 0;

    // Cálculos
    const porcentagemApp = cuponsTotais > 0 ? ((cuponsIdentificados / cuponsTotais) * 100).toFixed(2) : 0;
    const faltaPorcentagemApp = metaApp - parseFloat(porcentagemApp);
    const faltaVendas = metaVendas - vendasHorario; // Agora baseado em vendasHorario
    const faltaCartoes = metaCartoes - cartoesAtuais;
    const falta0mais15 = meta0mais15 - parcelado15; // Novo cálculo

    // Exibir relatório com emojis e animação
    document.getElementById('vendasHorarioTexto').textContent = `📈 Vendas no horário atual: R$ ${vendasHorario.toFixed(2)}`;
    document.getElementById('porcentagemApp').textContent = `📱 App: ${porcentagemApp}% (de ${cuponsIdentificados} cupons identificados em ${cuponsTotais} totais)`;
    document.getElementById('cartoesFeitos').textContent = `💳 Cartões feitos: ${cartoesAtuais}`;
    document.getElementById('faltaVendas').innerHTML = `🎯 Falta para meta de vendas: R$ ${faltaVendas.toFixed(2)} <span class="${faltaVendas <= 0 ? 'ok' : 'meta'}">${faltaVendas <= 0 ? '(Meta batida! 🎉)' : '(Abaixo da meta 😅)'}</span>`;
    document.getElementById('faltaApp').innerHTML = `🎯 Falta para meta de app: ${faltaPorcentagemApp.toFixed(2)}% <span class="${faltaPorcentagemApp <= 0 ? 'ok' : 'meta'}">${faltaPorcentagemApp <= 0 ? '(Meta batida! 🎉)' : '(Abaixo da meta 😅)'}</span>`;
    document.getElementById('faltaCartoes').innerHTML = `🎯 Falta para meta de cartões: ${faltaCartoes} <span class="${faltaCartoes <= 0 ? 'ok' : 'meta'}">${faltaCartoes <= 0 ? '(Meta batida! 🎉)' : '(Abaixo da meta 😅)'}</span>`;
    document.getElementById('falta0mais15').innerHTML = `🎯 Falta para meta de 0 + 15: R$ ${falta0mais15.toFixed(2)} <span class="${falta0mais15 <= 0 ? 'ok' : 'meta'}">${falta0mais15 <= 0 ? '(Meta batida! 🎉)' : '(Abaixo da meta 😅)'}</span>`;
    document.getElementById('parcelamentoTexto').textContent = `💰 Parcelamento (0 + 15) por valor: Parcelado (15x): R$ ${parcelado15.toFixed(2)}`;

    const relatorioDiv = document.getElementById('relatorio');
    relatorioDiv.style.display = 'block';
    relatorioDiv.classList.add('animado');
}

// Função para copiar relatório simples para WhatsApp
function copiarRelatorio() {
    const metaVendas = parseFloat(document.getElementById('metaVendas').value) || 0;
    const metaApp = parseFloat(document.getElementById('metaApp').value) || 0;
    const metaCartoes = parseFloat(document.getElementById('metaCartoes').value) || 0;
    const meta0mais15 = parseFloat(document.getElementById('meta0mais15').value) || 0;
    const vendasHorario = parseFloat(document.getElementById('vendasHorario').value) || 0;
    const cuponsIdentificados = parseFloat(document.getElementById('cuponsIdentificados').value) || 0;
    const cuponsTotais = parseFloat(document.getElementById('cuponsTotais').value) || 0;
    const cartoesAtuais = parseFloat(document.getElementById('cartoesAtuais').value) || 0;
    const parcelado15 = parseFloat(document.getElementById('parcelado15').value) || 0;

    // Recalcular para garantir dados atuais
    const porcentagemApp = cuponsTotais > 0 ? ((cuponsIdentificados / cuponsTotais) * 100).toFixed(2) : 0;
    const faltaPorcentagemApp = metaApp - parseFloat(porcentagemApp);
    const faltaVendas = metaVendas - vendasHorario;
    const faltaCartoes = metaCartoes - cartoesAtuais;
    const falta0mais15 = meta0mais15 - parcelado15;

    // Texto simples (maçante) para copiar
    const textoSimples = `
Relatório de Vendas - ${new Date().toLocaleString()}

Vendas no horário atual: R$ ${vendasHorario.toFixed(2)}
App: ${porcentagemApp}% (de ${cuponsIdentificados} cupons identificados em ${cuponsTotais} totais)
Cartões feitos: ${cartoesAtuais}
Falta para meta de vendas: R$ ${faltaVendas.toFixed(2)} ${faltaVendas <= 0 ? '(Meta batida!)' : '(Abaixo da meta)'}
Falta para meta de app: ${faltaPorcentagemApp.toFixed(2)}% ${faltaPorcentagemApp <= 0 ? '(Meta batida!)' : '(Abaixo da meta)'}
Falta para meta de cartões: ${faltaCartoes} ${faltaCartoes <= 0 ? '(Meta batida!)' : '(Abaixo da meta)'}
Falta para meta de 0 + 15: R$ ${falta0mais15.toFixed(2)} ${falta0mais15 <= 0 ? '(Meta batida!)' : '(Abaixo da meta)'}
Parcelamento (0 + 15) por valor: Parcelado (15x): R$ ${parcelado15.toFixed(2)}
    `.trim();

    // Copiar para área de transferência
    navigator.clipboard.writeText(textoSimples).then(() => {
        alert('Relatório copiado para a área de transferência! Cole no WhatsApp.');
    }).catch(err => {
        console.error('Erro ao copiar: ', err);
        alert('Erro ao copiar. Use Ctrl+C manualmente.');
    });
}

// Automação: Enviar relatório a cada hora (3600000 ms)
setInterval(() => {
    // Simula cálculo e envio (exibe no console; substitua por envio real)
    calcularRelatorio(); // Recalcula com dados atuais
    const relatorioTexto = `
🚀 Relatório Automatizado - ${new Date().toLocaleString()}
📈 Vendas no horário: R$ ${document.getElementById('vendasHorario').value || 0}
📱 App: ${document.getElementById('porcentagemApp').textContent}
💳 Cartões feitos: ${document.getElementById('cartoesAtuais').value || 0}
🎯 Falta vendas: ${document.getElementById('faltaVendas').textContent}
🎯 Falta app: ${document.getElementById('faltaApp').textContent}
🎯 Falta cartões: ${document.getElementById('faltaCartoes').textContent}
🎯 Falta 0 + 15: ${document.getElementById('falta0mais15').textContent}
💰 Parcelamento: ${document.getElementById('parcelamentoTexto').textContent}
    `;
    console.log('Relatório enviado:', relatorioTexto);
    alert('Relatório automatizado enviado! (Verifique o console para detalhes.)');

    // Para envio real de email: Integre EmailJS ou backend.
    // Exemplo com EmailJS (adicione <script src="https://cdn.jsdelivr.net/npm/@emailjs/browser@3/dist/email.min.js"></script> no head):
    // emailjs.send('service_id', 'template_id', { message: relatorioTexto });
}, 3600000); // A cada 1 hora
