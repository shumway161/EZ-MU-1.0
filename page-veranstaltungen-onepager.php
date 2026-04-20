<?php
/**
 * Template Name: Veranstaltungen Onepager
 * Description: Ein Onepager für Veranstaltungen mit Intro, aktuellen, vergangenen und fortlaufenden Events sowie Newsletter-Anmeldung.
 */

get_header();
?>

<style>
    :root {
        --hauptfarbe: #668864;
        --nebenfarbe: #b5ceb4;
        --headline: #d8ffc8;
        --text: #ffffff;
    }

    .event-onepager {
        background-color: var(--hauptfarbe);
        color: var(--text);
        font-family: 'Arial', sans-serif;
        line-height: 1.6;
    }

    .event-onepager * {
        box-sizing: border-box;
    }

    .container {
        max-width: 1200px;
        margin: 0 auto;
        padding: 0 20px;
    }

    /* Hero Section */
    .hero-section {
        background: linear-gradient(135deg, var(--hauptfarbe) 0%, #4a6b48 100%);
        padding: 80px 0;
        text-align: center;
    }

    .hero-section h1 {
        color: var(--headline);
        font-size: 3rem;
        margin-bottom: 30px;
        text-transform: uppercase;
        letter-spacing: 2px;
    }

    .intro-text {
        max-width: 800px;
        margin: 0 auto;
        font-size: 1.1rem;
        color: var(--text);
    }

    /* Section Styles */
    .section {
        padding: 60px 0;
    }

    .section-title {
        color: var(--headline);
        font-size: 2.5rem;
        margin-bottom: 40px;
        text-align: center;
        position: relative;
    }

    .section-title::after {
        content: '';
        display: block;
        width: 80px;
        height: 3px;
        background-color: var(--nebenfarbe);
        margin: 15px auto 0;
    }

    /* Event Card */
    .event-card {
        background-color: rgba(255, 255, 255, 0.1);
        border-radius: 10px;
        padding: 30px;
        margin-bottom: 40px;
        border: 1px solid var(--nebenfarbe);
    }

    .event-header {
        display: flex;
        flex-wrap: wrap;
        gap: 20px;
        margin-bottom: 20px;
    }

    .event-info {
        flex: 1;
        min-width: 250px;
    }

    .event-date {
        color: var(--nebenfarbe);
        font-weight: bold;
        font-size: 1.2rem;
        margin-bottom: 10px;
    }

    .event-title {
        color: var(--headline);
        font-size: 1.8rem;
        margin-bottom: 10px;
    }

    .event-location {
        color: var(--text);
        font-style: italic;
        margin-bottom: 15px;
    }

    .event-description {
        color: var(--text);
        margin-bottom: 20px;
    }

    .event-images {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
        gap: 20px;
        margin-top: 20px;
    }

    .event-image {
        width: 100%;
        height: 200px;
        object-fit: cover;
        border-radius: 8px;
        border: 2px solid var(--nebenfarbe);
    }

    /* Button Styles */
    .btn-ticket {
        display: inline-block;
        background-color: var(--nebenfarbe);
        color: var(--hauptfarbe);
        padding: 15px 35px;
        text-decoration: none;
        font-weight: bold;
        border-radius: 5px;
        text-transform: uppercase;
        letter-spacing: 1px;
        transition: all 0.3s ease;
        margin-top: 20px;
    }

    .btn-ticket:hover {
        background-color: var(--headline);
        transform: translateY(-2px);
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
    }

    /* Archive Navigation */
    .archive-nav {
        text-align: center;
        margin-top: 40px;
    }

    .archive-btn {
        display: inline-block;
        background-color: transparent;
        color: var(--headline);
        padding: 12px 30px;
        text-decoration: none;
        border: 2px solid var(--headline);
        border-radius: 5px;
        font-weight: bold;
        transition: all 0.3s ease;
    }

    .archive-btn:hover {
        background-color: var(--headline);
        color: var(--hauptfarbe);
    }

    /* Fortlaufende Veranstaltungen */
    .ongoing-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: 30px;
    }

    .ongoing-card {
        background-color: rgba(255, 255, 255, 0.1);
        border-radius: 10px;
        padding: 25px;
        border-left: 4px solid var(--nebenfarbe);
    }

    .ongoing-card h3 {
        color: var(--headline);
        font-size: 1.4rem;
        margin-bottom: 15px;
    }

    .ongoing-schedule {
        color: var(--nebenfarbe);
        font-weight: bold;
        margin-bottom: 10px;
    }

    /* Newsletter Section */
    .newsletter-section {
        background-color: var(--nebenfarbe);
        padding: 80px 0;
    }

    .newsletter-section .section-title {
        color: var(--hauptfarbe);
    }

    .newsletter-section .section-title::after {
        background-color: var(--hauptfarbe);
    }

    .newsletter-form {
        max-width: 600px;
        margin: 0 auto;
        text-align: center;
    }

    .newsletter-text {
        color: var(--hauptfarbe);
        font-size: 1.2rem;
        margin-bottom: 30px;
    }

    .newsletter-input-group {
        display: flex;
        gap: 15px;
        flex-wrap: wrap;
        justify-content: center;
    }

    .newsletter-input {
        flex: 1;
        min-width: 250px;
        padding: 15px 20px;
        border: none;
        border-radius: 5px;
        font-size: 1rem;
    }

    .newsletter-submit {
        background-color: var(--hauptfarbe);
        color: var(--text);
        padding: 15px 35px;
        border: none;
        border-radius: 5px;
        font-weight: bold;
        cursor: pointer;
        text-transform: uppercase;
        letter-spacing: 1px;
        transition: all 0.3s ease;
    }

    .newsletter-submit:hover {
        background-color: var(--hauptfarbe);
        opacity: 0.9;
        transform: translateY(-2px);
    }

    /* Footer */
    .event-footer {
        background-color: #3a5a38;
        padding: 40px 0;
        text-align: center;
        color: var(--text);
    }

    /* Responsive */
    @media (max-width: 768px) {
        .hero-section h1 {
            font-size: 2rem;
        }

        .section-title {
            font-size: 2rem;
        }

        .event-title {
            font-size: 1.5rem;
        }

        .newsletter-input-group {
            flex-direction: column;
        }

        .newsletter-input {
            width: 100%;
        }
    }
</style>

<div class="event-onepager">

    <!-- Hero Section mit Intro -->
    <section class="hero-section">
        <div class="container">
            <h1>Veranstaltungen & Events</h1>
            <div class="intro-text">
                <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem. Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex ea commodi consequatur. Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur, vel illum qui dolorem eum fugiat quo voluptas nulla pariatur. At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa qui officia deserunt mollitia animi, id est laborum et dolorum fuga.
                </p>
            </div>
        </div>
    </section>

    <!-- Aktuelle Veranstaltungen -->
    <section class="section">
        <div class="container">
            <h2 class="section-title">Aktuelle Veranstaltungen</h2>
            
            <?php
            // Query für aktuelle Veranstaltungen (Custom Post Type oder Kategorie)
            $args_current = array(
                'post_type' => 'veranstaltung',
                'posts_per_page' => 3,
                'meta_key' => '_event_date',
                'orderby' => 'meta_value',
                'order' => 'ASC',
                'meta_query' => array(
                    array(
                        'key' => '_event_date',
                        'value' => date('Y-m-d'),
                        'compare' => '>=',
                        'type' => 'DATE'
                    )
                )
            );
            
            $current_events = new WP_Query($args_current);
            
            if ($current_events->have_posts()) :
                while ($current_events->have_posts()) : $current_events->the_post();
                    $event_date = get_post_meta(get_the_ID(), '_event_date', true);
                    $event_location = get_post_meta(get_the_ID(), '_event_location', true);
                    $event_images = get_post_meta(get_the_ID(), '_event_images', true);
                    $ticket_url = get_post_meta(get_the_ID(), '_ticket_url', true);
                    ?>
                    
                    <article class="event-card">
                        <div class="event-header">
                            <div class="event-info">
                                <div class="event-date">
                                    📅 <?php echo date('d.m.Y H:i', strtotime($event_date)); ?> Uhr
                                </div>
                                <h3 class="event-title"><?php the_title(); ?></h3>
                                <div class="event-location">
                                    📍 <?php echo esc_html($event_location); ?>
                                </div>
                            </div>
                        </div>
                        
                        <div class="event-description">
                            <?php the_content(); ?>
                        </div>
                        
                        <?php if ($event_images && is_array($event_images)) : ?>
                        <div class="event-images">
                            <?php foreach (array_slice($event_images, 0, 2) as $image_id) : ?>
                                <?php $img_url = wp_get_attachment_image_url($image_id, 'large'); ?>
                                <?php if ($img_url) : ?>
                                    <img src="<?php echo esc_url($img_url); ?>" alt="<?php the_title(); ?>" class="event-image">
                                <?php endif; ?>
                            <?php endforeach; ?>
                        </div>
                        <?php endif; ?>
                        
                        <?php if ($ticket_url) : ?>
                        <a href="<?php echo esc_url($ticket_url); ?>" class="btn-ticket" target="_blank">
                            🎫 Hier Tickets bestellen
                        </a>
                        <?php endif; ?>
                    </article>
                    
                    <?php
                endwhile;
                wp_reset_postdata();
            else :
                ?>
                <p style="text-align: center; font-size: 1.2rem;">Derzeit sind keine aktuellen Veranstaltungen geplant.</p>
                <?php
            endif;
            ?>
        </div>
    </section>

    <!-- Vergangene Veranstaltungen mit Archiv -->
    <section class="section" style="background-color: rgba(0,0,0,0.1);">
        <div class="container">
            <h2 class="section-title">Vergangene Veranstaltungen</h2>
            
            <?php
            // Query für vergangene Veranstaltungen (limitiert auf die neuesten 5)
            $args_past = array(
                'post_type' => 'veranstaltung',
                'posts_per_page' => 5,
                'meta_key' => '_event_date',
                'orderby' => 'meta_value',
                'order' => 'DESC',
                'meta_query' => array(
                    array(
                        'key' => '_event_date',
                        'value' => date('Y-m-d'),
                        'compare' => '<',
                        'type' => 'DATE'
                    )
                )
            );
            
            $past_events = new WP_Query($args_past);
            
            if ($past_events->have_posts()) :
                while ($past_events->have_posts()) : $past_events->the_post();
                    $event_date = get_post_meta(get_the_ID(), '_event_date', true);
                    $event_location = get_post_meta(get_the_ID(), '_event_location', true);
                    $event_images = get_post_meta(get_the_ID(), '_event_images', true);
                    ?>
                    
                    <article class="event-card">
                        <div class="event-header">
                            <div class="event-info">
                                <div class="event-date">
                                    📅 <?php echo date('d.m.Y H:i', strtotime($event_date)); ?> Uhr
                                </div>
                                <h3 class="event-title"><?php the_title(); ?></h3>
                                <div class="event-location">
                                    📍 <?php echo esc_html($event_location); ?>
                                </div>
                            </div>
                        </div>
                        
                        <div class="event-description">
                            <?php the_excerpt(); ?>
                        </div>
                        
                        <?php if ($event_images && is_array($event_images)) : ?>
                        <div class="event-images">
                            <?php foreach (array_slice($event_images, 0, 2) as $image_id) : ?>
                                <?php $img_url = wp_get_attachment_image_url($image_id, 'thumbnail'); ?>
                                <?php if ($img_url) : ?>
                                    <img src="<?php echo esc_url($img_url); ?>" alt="<?php the_title(); ?>" class="event-image">
                                <?php endif; ?>
                            <?php endforeach; ?>
                        </div>
                        <?php endif; ?>
                        
                        <a href="<?php the_permalink(); ?>" class="archive-btn">
                            📖 Zum Veranstaltungsrückblick
                        </a>
                    </article>
                    
                    <?php
                endwhile;
                wp_reset_postdata();
            else :
                ?>
                <p style="text-align: center; font-size: 1.2rem;">Noch keine vergangenen Veranstaltungen.</p>
                <?php
            endif;
            ?>
            
            <!-- Archiv Navigation -->
            <div class="archive-nav">
                <a href="/veranstaltungsarchiv/" class="archive-btn">
                    🗄️ Zum kompletten Veranstaltungsarchiv
                </a>
            </div>
        </div>
    </section>

    <!-- Fortlaufende Veranstaltungen -->
    <section class="section">
        <div class="container">
            <h2 class="section-title">Fortlaufende Veranstaltungen</h2>
            
            <?php
            // Query für fortlaufende Veranstaltungen
            $args_ongoing = array(
                'post_type' => 'veranstaltung',
                'posts_per_page' => -1,
                'meta_key' => '_is_ongoing',
                'meta_value' => '1',
                'meta_compare' => '='
            );
            
            $ongoing_events = new WP_Query($args_ongoing);
            
            if ($ongoing_events->have_posts()) :
                ?>
                <div class="ongoing-grid">
                <?php
                while ($ongoing_events->have_posts()) : $ongoing_events->the_post();
                    $schedule = get_post_meta(get_the_ID(), '_ongoing_schedule', true);
                    ?>
                    
                    <article class="ongoing-card">
                        <h3><?php the_title(); ?></h3>
                        <?php if ($schedule) : ?>
                        <div class="ongoing-schedule">
                            ⏰ <?php echo esc_html($schedule); ?>
                        </div>
                        <?php endif; ?>
                        <div class="event-description">
                            <?php the_excerpt(); ?>
                        </div>
                        <a href="<?php the_permalink(); ?>" class="archive-btn" style="font-size: 0.9rem; padding: 10px 20px;">
                            Mehr erfahren →
                        </a>
                    </article>
                    
                    <?php
                endwhile;
                ?>
                </div>
                <?php
                wp_reset_postdata();
            else :
                ?>
                <p style="text-align: center; font-size: 1.2rem;">Derzeit sind keine fortlaufenden Veranstaltungen gelistet.</p>
                <?php
            endif;
            ?>
        </div>
    </section>

    <!-- Newsletter Anmeldung -->
    <section class="newsletter-section">
        <div class="container">
            <h2 class="section-title">Newsletter Anmeldung</h2>
            <div class="newsletter-form">
                <p class="newsletter-text">
                    Verpasse keine Veranstaltung mehr! Melde dich jetzt zu unserem Newsletter an und erhalte regelmäßige Updates über kommende Events, Specials und exklusive Angebote.
                </p>
                
                <form action="" method="post" class="newsletter-form-inner">
                    <div class="newsletter-input-group">
                        <input type="text" name="newsletter_name" placeholder="Dein Name" class="newsletter-input" required>
                        <input type="email" name="newsletter_email" placeholder="Deine E-Mail-Adresse" class="newsletter-input" required>
                        <button type="submit" class="newsletter-submit">
                            ✉️ Anmelden
                        </button>
                    </div>
                    <div style="margin-top: 15px; font-size: 0.9rem; color: var(--hauptfarbe);">
                        <label>
                            <input type="checkbox" name="newsletter_consent" required>
                            Ich stimme der Verarbeitung meiner Daten gemäß der Datenschutzerklärung zu.
                        </label>
                    </div>
                </form>
            </div>
        </div>
    </section>

    <!-- Footer -->
    <footer class="event-footer">
        <div class="container">
            <p>&copy; <?php echo date('Y'); ?> Veranstaltungen & Events. Alle Rechte vorbehalten.</p>
            <p style="margin-top: 10px;">
                <a href="/impressum/" style="color: var(--nebenfarbe); text-decoration: none; margin: 0 10px;">Impressum</a> |
                <a href="/datenschutz/" style="color: var(--nebenfarbe); text-decoration: none; margin: 0 10px;">Datenschutz</a>
            </p>
        </div>
    </footer>

</div>

<?php
// Newsletter Formular Verarbeitung
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['newsletter_email'])) {
    $name = sanitize_text_field($_POST['newsletter_name']);
    $email = sanitize_email($_POST['newsletter_email']);
    
    if (!empty($email) && is_email($email)) {
        // Hier kannst du die Newsletter-Anmeldung verarbeiten
        // z.B. in eine Datenbank speichern oder an einen Newsletter-Dienst senden
        
        // Beispiel: Als Draft Post speichern
        $subscriber = array(
            'post_title' => $name . ' - ' . $email,
            'post_type' => 'newsletter_subscriber',
            'post_status' => 'publish'
        );
        // wp_insert_post($subscriber);
        
        echo '<script>alert("Vielen Dank für Ihre Anmeldung zum Newsletter!");</script>';
    }
}

get_footer();
?>
