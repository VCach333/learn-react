import List from '../../components/List'

function ListsPage() {

    const listItens = ['React', 'Vue', 'Angular']

    return (

        <div className="list-render--content">
            <List title="Liguagens de Programação" itens={listItens} />
            <List itens={[]} />
        </div>
    )
}

export default ListsPage