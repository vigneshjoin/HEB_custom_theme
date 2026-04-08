<div class="wrap">
    <table class="form-table" border="1">
        <tr style="background-color: #00414c;">
            <th style="text-align: center;color: #ffffff;">Select</th>
            <th style="text-align: center;color: #ffffff;">Choose Rates</th>
            <th style="text-align: center;color: #ffffff;">Shortcode</th>
        </tr>
        <tr valign="top">
            <th scope="row"><label for="rates_api">Select your dropdown to see the shortcodes:</label></th>
            <td><select name="rates_api" id="rates_api">
              <option value="chipca_reversemortgage">Chip.ca Reverse Mortgage</option>
              <option value="chipcafr_reversemortgage">franchis.chip.ca Reverse Mortgage</option>
              <option value="chipadvisor_reversemortgage">Chipadvisor.ca Reverse Mortgage</option>
              <option value="chipadvisor_chipmax">Chipadvisor.ca Chipmax</option>
              <option value="chipadvisor_chipopen">Chipadvisor.ca ChipOpen</option>
              <option value="chipadvisor_incomeadvantage">Chipadvisor.ca IncomeAdvantage</option>
              <option value="chipconseiller_reversemortgage">Chipconseiller.ca Reversemortgage</option>
              <option value="chipconseiller_chipmax">Chipconseiller.ca Chipmax</option>
              <option value="chipconseiller_chipopen">Chipconseiller.ca Chipopen</option>
              <option value="chipconseiller_incomeadvantage">Chipconseiller.ca Incomeadvantage</option>
              <option value="homeequity_reversemortgage">Homeequitybank.ca Reversemortgage</option>
              <option value="homeequity_incomeadvantage">Homeequitybank.ca Incomeadvantage</option>
              <option value="homeequity_chipmax">Homeequitybank.ca Chipmax</option>
              <option value="homeequity_chipopen">Homeequitybank.ca Chiopen</option>
              <option value="homeequity_additional_funds">Homeequitybank.ca Additional Funds</option>
              <option value="homeequity_chiplegacy">Homeequitybank.ca Chiplegacyx</option>
              <option value="banque_reversemortgage">Banquehomeequity.ca Reversemortgage</option>
              <option value="banque_chipmax">Banquehomeequity.ca Chipmax</option>
              <option value="banque_chipopen">Banquehomeequity.ca Chipopen</option>
              <option value="banque_incomeadvantage">Banquehomeequity.ca Incomeadvantage</option>
              <option value="banque_additional_funds">Banquehomeequity.ca Additional Funds</option>
              <option value="banque_chiplegacy">Banquehomeequity.ca Chiplegacy</option>
          </select></td>
          <td><div class="shortcode" id="shortcode"><code id="code"></code> <a href="#" onClick="selectText(event ,'code');return false">Copy</a></div></td>
      </tr>
  </table>

  <script type="text/javascript">
    jQuery("#shortcode code").html('['+jQuery('#rates_api :selected').val()+']');
    jQuery('#rates_api').change(function(){
        jQuery("#shortcode code").html('['+jQuery('#rates_api :selected').val()+']');
    });

    function copyfieldvalue(e, id){
        var field = document.querySelector(id);
        field.focus()
        console.log(field.text);
        field.setSelectionRange(6, field.html.length)
        var copysuccess = copySelectionText()
        if (copysuccess){
            showtooltip(e)
        }
    }

    function selectText(e,node) {
        node = document.getElementById(node);

        if (document.body.createTextRange) {
            const range = document.body.createTextRange();
            range.moveToElementText(node);
            range.select();
            var copysuccess = copySelectionText()
        } else if (window.getSelection) {
            const selection = window.getSelection();
            const range = document.createRange();
            range.selectNodeContents(node);
            selection.removeAllRanges();
            selection.addRange(range);
            var copysuccess = copySelectionText()
        } else {
            console.warn("Could not select text in node: Unsupported browser.");
        }
        if (copysuccess){
            alert('Copied');
        }
    }
    function copySelectionText(){
    var copysuccess // var to check whether execCommand successfully executed
    try{
        copysuccess = document.execCommand("copy") // run command to copy selected text to clipboard
    } catch(e){
        copysuccess = false
    }
    return copysuccess
}

</script>

<hr>

<form method="post" action="options.php">
    <h2>Rates Api Settings</h2>
    <?php settings_fields( 'rates-api-settings-group' ); ?>
    <?php do_settings_sections( 'rates-api-settings-group' ); ?>
    <table class="form-table">
        <tr valign="top">
        <th scope="row">Rates Api Url</th>
        <td><input type="text" name="rates_api_url" value="<?php echo esc_attr (get_option('rates_api_url') ); ?>" /></td>
        </tr>
         
        <tr valign="top">
        <th scope="row">Rates Api Username</th>
        <td><input type="text" name="rates_username" value="<?php echo esc_attr (get_option('rates_username')); ?>" /></td>
        </tr>
        
        <tr valign="top">
        <th scope="row">Rates Api Customer Key</th>
        <td><input type="text" name="rates_customer_key" value="<?php echo esc_attr (get_option('rates_customer_key')); ?>" /></td>
        </tr>
    </table>
    
    <?php submit_button(); ?>

</form>
</div>