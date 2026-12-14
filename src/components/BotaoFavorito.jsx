// BotaoFavorito: botão para marcar ou desmarcar uma receita como favorita.
// Props: ativo (boolean) e aoClicar (função chamada quando o botão é clicado).

function BotaoFavorito({ ativo, aoClicar }) {
  return (
    <button
      type="button"
      className={ativo ? 'favorito favorito--ativo' : 'favorito'}
      onClick={aoClicar}
      aria-pressed={ativo}
    >
      {ativo ? 'Favorita' : 'Favoritar'}
    </button>
  )
}

export default BotaoFavorito
