<section class="seccion-buzon" id="buzon">
    <div class="buzon-container">
        <div class="buzon-card">
            <div class="buzon-icon">📬</div>
            <h2>Buzón de Confesiones</h2>
            <p>Escribe algo que nunca me hayas dicho, un secreto o simplemente un "te amo". Solo yo podré leerlo.</p>
            
            <form action="save_msg.php" method="POST" id="form-buzon">
                <div class="input-group">
                    <textarea 
                        name="mensaje" 
                        id="mensaje-buzon" 
                        placeholder="Escribe tu mensaje aquí, Humberto..." 
                        required
                    ></textarea>
                    <div class="textarea-focus"></div>
                </div>
                
                <button type="submit" class="btn-love">
                    <span>Enviar al Corazón</span>
                    <i class="heart-mini">❤</i>
                </button>
            </form>
        </div>
    </div>
</section>