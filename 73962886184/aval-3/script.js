
const form = document.getElementById('person-form');
const tbody = document.getElementById('people');
const error = document.getElementById('error');

let people = [];

try {
  people = JSON.parse(
      localStorage.getItem('imc-pessoas') || '[]'
        );
        } catch {
          people = [];
          }

          function classification(imc) {
            if (imc < 18.5) return 'Abaixo da faixa de referência';
              if (imc < 25) return 'Faixa de referência';
                if (imc < 30) return 'Acima da faixa de referência';
                  return 'IMC elevado';
                  }

                  function render() {
                    tbody.innerHTML = '';

                      if (!people.length) {
                          tbody.innerHTML = `
                                <tr>
                                        <td class="empty" colspan="7">
                                                  Nenhuma pessoa cadastrada ainda.
                                                          </td>
                                                                </tr>`;
                                                                    return;
                                                                      }

                                                                        people.forEach((p, i) => {
                                                                            const tr = document.createElement('tr');

                                                                                const values = [
                                                                                      p.name,
                                                                                            String(p.age),
                                                                                                  p.height.toFixed(2).replace('.', ',') + ' m',
                                                                                                        p.weight.toFixed(1).replace('.', ',') + ' kg',
                                                                                                              p.bmi.toFixed(1).replace('.', ',')
                                                                                                                  ];

                                                                                                                      values.forEach(v => {
                                                                                                                            const td = document.createElement('td');
                                                                                                                                  td.textContent = v;
                                                                                                                                        tr.appendChild(td);
                                                                                                                                            });

                                                                                                                                                const classificationCell = document.createElement('td');
                                                                                                                                                    const tag = document.createElement('span');

                                                                                                                                                        tag.className = p.age < 20 ? 'tag info' : 'tag';

                                                                                                                                                            tag.textContent = p.age < 20
                                                                                                                                                                  ? 'Avaliação por idade'
                                                                                                                                                                        : classification(p.bmi);

                                                                                                                                                                            classificationCell.appendChild(tag);
                                                                                                                                                                                tr.appendChild(classificationCell);

                                                                                                                                                                                    const action = document.createElement('td');
                                                                                                                                                                                        const del = document.createElement('button');

                                                                                                                                                                                            del.className = 'delete';
                                                                                                                                                                                                del.textContent = 'Excluir';
                                                                                                                                                                                                    del.setAttribute('aria-label', 'Excluir ' + p.name);

                                                                                                                                                                                                        del.addEventListener('click', () => {
                                                                                                                                                                                                              people.splice(i, 1);
                                                                                                                                                                                                                    save();
                                                                                                                                                                                                                        });

                                                                                                                                                                                                                            action.appendChild(del);
                                                                                                                                                                                                                                tr.appendChild(action);

                                                                                                                                                                                                                                    tbody.appendChild(tr);
                                                                                                                                                                                                                                      });
                                                                                                                                                                                                                                      }

                                                                                                                                                                                                                                      function save() {
                                                                                                                                                                                                                                        localStorage.setItem(
                                                                                                                                                                                                                                            'imc-pessoas',
                                                                                                                                                                                                                                                JSON.stringify(people)
                                                                                                                                                                                                                                                  );

                                                                                                                                                                                                                                                    render();
                                                                                                                                                                                                                                                    }

                                                                                                                                                                                                                                                    form.addEventListener('submit', event => {
                                                                                                                                                                                                                                                      event.preventDefault();
                                                                                                                                                                                                                                                        error.textContent = '';

                                                                                                                                                                                                                                                          const data = new FormData(form);

                                                                                                                                                                                                                                                            const name = String(data.get('name')).trim();
                                                                                                                                                                                                                                                              const age = Number(data.get('age'));
                                                                                                                                                                                                                                                                const height = Number(data.get('height'));
                                                                                                                                                                                                                                                                  const weight = Number(data.get('weight'));

                                                                                                                                                                                                                                                                    if (
                                                                                                                                                                                                                                                                        !name ||
                                                                                                                                                                                                                                                                            !Number.isInteger(age) ||
                                                                                                                                                                                                                                                                                age < 1 ||
                                                                                                                                                                                                                                                                                    age > 120 ||
                                                                                                                                                                                                                                                                                        height < 0.5 ||
                                                                                                                                                                                                                                                                                            height > 2.7 ||
                                                                                                                                                                                                                                                                                                weight < 2 ||
                                                                                                                                                                                                                                                                                                    weight > 500
                                                                                                                                                                                                                                                                                                      ) {
                                                                                                                                                                                                                                                                                                          error.textContent =
                                                                                                                                                                                                                                                                                                                'Confira os dados informados e tente novamente.';
                                                                                                                                                                                                                                                                                                                    return;
                                                                                                                                                                                                                                                                                                                      }

                                                                                                                                                                                                                                                                                                                        people.push({
                                                                                                                                                                                                                                                                                                                            name,
                                                                                                                                                                                                                                                                                                                                age,
                                                                                                                                                                                                                                                                                                                                    height,
                                                                                                                                                                                                                                                                                                                                        weight,
                                                                                                                                                                                                                                                                                                                                            bmi: weight / (height * height)
                                                                                                                                                                                                                                                                                                                                              });

                                                                                                                                                                                                                                                                                                                                                save();
                                                                                                                                                                                                                                                                                                                                                  form.reset();
                                                                                                                                                                                                                                                                                                                                                  });

                                                                                                                                                                                                                                                                                                                                                  render();
                                                                                                                                                                                                                                                                                                                                                  