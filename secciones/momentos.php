<section class="seccion-memories">
    <h2 class="section-title">Momentos Mágicos</h2>
    <div class="moments-grid">
        <?php 
        // Generamos 8 tarjetas. 
        // Cuando quieras poner tus fotos reales, cambia el 'src' por 'imagenes/tu_foto.jpg'
        for($i=1; $i<=8; $i++): 
        ?>
        <div class="memory-card">
            <div class="card-inner">
                <div class="card-front">
                    <img src="https://picsum.photos/300/400?random=<?php echo $i+10; ?>" alt="Recuerdo <?php echo $i; ?>">
                </div>
                <div class="card-back">
                    <div class="card-back-content">
                        <span class="heart-icon">❤️</span>
                        <p>Recuerdo #<?php echo $i; ?></p>
                        <small>Eres lo mejor que me ha pasado en estos 9 meses.</small>
                    </div>
                </div>
            </div>
        </div>
        <?php endfor; ?>
    </div>
</section>