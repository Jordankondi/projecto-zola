interface PropsModal {
  closeModalFn: () => void;
}

export function Modal({ closeModalFn }: PropsModal) {
  return (
    <div className="bg-gray-600/30 w-full h-full fixed inset-0 items-center justify-center flex">
      <div className="bg-gray-100 w-2xl h-auto p-5 shadow-lg rounded-md space-y-8">
        <div className="flex gap-2">
          <div>
            <h1 className="text-xl font-bold">Marcar manutenção</h1>
            <p className="text-gray-500">
              Adicione os dados e requisite uma manutenção!
            </p>
          </div>
        </div>
        <div className="w-full space-y-5">
          <div className="flex flex-col gap-0.5">
            <label
              htmlFor="descricao_manutencao"
              className="font-bold text-gray-500"
            >
              Descrição
            </label>
            <input
              type="text"
              name="descricao_manutencao"
              className="outline-0 border-2 border-gray-300 p-1.5 rounded-md focus:ring-2 focus:ring-green-500/20"
            />
          </div>
          <div className="flex w-full gap-5">
            <div className="flex flex-col gap-0.5 w-1/2">
              <label
                htmlFor="data_manutencao"
                className="font-bold text-gray-500"
              >
                Data
              </label>
              <input
                type="datetime-local"
                name="data_manutencao"
                className="outline-0 border-2 border-gray-300 p-1.5 rounded-md focus:ring-2 focus:ring-green-500/20"
              />
            </div>
            <div className="flex flex-col gap-0.5 w-1/2">
              <label
                htmlFor="prioridade_manutencao"
                className="font-bold text-gray-500"
              >
                Prioridade
              </label>
              <select
                name="prioridade_manutencao"
                className="outline-0 border-2 border-gray-300 p-2 rounded-md focus:ring-2 focus:ring-green-500/20"
              >
                <option value="baixa">Baixa - Estética/Melhoria</option>
                <option value="media">Média - Preventiva/Necessária</option>
                <option value="maxima">Máxima - Emergência/Crítica</option>
              </select>
            </div>
          </div>
        </div>
        <div className="flex gap-2.5 items-center justify-end">
          <button
            onClick={closeModalFn}
            className="flex gap-2 rounded-lg border border-neutral-200 bg-white px-4 py-2 text-sm font-medium text-neutral-700 transition-colors hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700"
          >
            Fechar
          </button>
          <button className="flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all hover:bg-emerald-700">
            Confirmar
          </button>
        </div>
      </div>
    </div>
  );
}
