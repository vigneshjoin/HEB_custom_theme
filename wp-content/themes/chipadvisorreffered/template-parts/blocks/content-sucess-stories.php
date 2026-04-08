<?php
/**
 * Block Name: Clients Content sucess stories
 */

$story_section = get_field('story_section');
$story_section_descriptions = get_field('story_section_descriptions');
$success_stories = get_field('success_stories');
?>
<section class="success-stories">
    <div class="container">
        <div class="heading-section">
            <h2><?php echo $story_section; ?></h2>
            <p><?php echo $story_section_descriptions; ?></p>
        </div>
        <div class="wrapper">
            <div class="center-slider" id="success-stories">
                <?php
                if (!empty($success_stories)) {
                    foreach ($success_stories as $index => $story) {
                        echo '<div class="slide_item">
                                <div class="slide">
                                    <h6>' . $story['stories'] . '</h6>
                                    <small>' . $story['story_name'] . '</small>
                                </div>
                            </div>';
                    }
                }
                ?>
            </div>
        </div>
    </div>
</section>
