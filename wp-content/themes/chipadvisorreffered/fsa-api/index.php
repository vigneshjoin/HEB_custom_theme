<?php
// Load WordPress core to enable default mail function
$wp_load_path = dirname(__FILE__) . '/../../../../wp-load.php';
if (file_exists($wp_load_path)) {
    require_once $wp_load_path;
    
    // Check if WordPress is properly loaded
    if (!function_exists('wp_mail')) {
        error_log('Warning: WordPress wp_mail function not available. Email functionality may not work properly.');
    }
} else {
    error_log('Warning: WordPress wp-load.php not found. Email functionality may not work properly.');
}

/**
 * FSA API Script with Comprehensive Logging
 * Creates a new log file for each execution with detailed step-by-step logging
 */

class FSALogger {
    private $logFile;
    public $startTime;
    
    public function __construct() {
        $this->startTime = microtime(true);
        $this->log("=== FSA API Script Started ===");
        $this->log("Script execution started at: " . date('Y-m-d H:i:s'));
        $this->log("Script file: " . __FILE__);
    }

    public function log($message, $level = 'INFO') {
        $timestamp = date('Y-m-d H:i:s');
        $memoryUsage = memory_get_usage(true);
        $memoryUsageMB = round($memoryUsage / 1024 / 1024, 2);
        
        $logEntry = "[{$timestamp}] [{$level}] [Memory: {$memoryUsageMB}MB] {$message}\n";
        echo $logEntry;
    }
    
    public function logError($message) {
        $this->log($message, 'ERROR');
    }
    
    public function logSuccess($message) {
        $this->log($message, 'SUCCESS');
    }
    
    public function logDatabase($operation, $details) {
        $this->log("Database Operation: {$operation} - {$details}", 'DB');
    }
    
    public function logAPI($operation, $details) {
        $this->log("API Operation: {$operation} - {$details}", 'API');
    }
    
    public function finish() {
        $endTime = microtime(true);
        $executionTime = round($endTime - $this->startTime, 4);
        
        $this->log("=== FSA API Script Completed ===");
        $this->log("Total execution time: {$executionTime} seconds");
        $this->log("Log file saved to: {$this->logFile}");
        $this->log("=" . str_repeat("=", 50));
    }
}

/**
 * Email Notification Class for FSA API Script
 * Sends detailed reports via email after script execution
 */
class FSAEmailNotifier {
    private $logger;
    private $recipients;
    private $fromEmail;
    private $fromName;
    
    public function __construct($logger) {
        $this->logger = $logger;
        // Set hardcoded email configuration
        $this->recipients = 'dev.admin@iquanti.com';
        $this->fromEmail = 'chip.admin@iquanti.com';
        $this->fromName = 'ChipAdmin';
        
        // Configure WordPress mail settings
        if (function_exists('add_filter')) {
            add_filter('wp_mail_from', function() {
                return $this->fromEmail;
            });
            
            add_filter('wp_mail_from_name', function() {
                return $this->fromName;
            });
            
            add_filter('wp_mail_content_type', function() {
                return 'text/html';
            });
        }
        
        $this->logger->log("Email configuration loaded:");
        $this->logger->log("  - Recipients: {$this->recipients}");
        $this->logger->log("  - From: {$this->fromName} <{$this->fromEmail}>");
        $this->logger->log("  - WordPress mail filters configured");
    }
    
  
    
    public function sendProcessingReport($totalRecords, $activeCount, $insertedCount, $errorCount, $executionTime) {
        $this->logger->log("Preparing email report...");
        
        $subject = "Live - Chipadvisor - FSA API Script Execution Report - " . date('Y-m-d H:i:s');
        
        $body = $this->generateEmailBody($totalRecords, $activeCount, $insertedCount, $errorCount, $executionTime);
        
        $headers = $this->generateEmailHeaders();
        
        if ($this->sendEmail($subject, $body, $headers)) {
            $this->logger->logSuccess("Email report sent successfully");
            return true;
        } else {
            $this->logger->logError("Failed to send email report");
            return false;
        }
    }
    
    private function generateEmailBody($totalRecords, $activeCount, $insertedCount, $errorCount, $executionTime) {
        $body = "
<html>
<head>
    <style>
        body { font-family: Arial, sans-serif; margin: 20px; }
        .header { background-color: #f8f9fa; padding: 15px; border-radius: 5px; margin-bottom: 20px; }
        .summary { background-color: #e9ecef; padding: 15px; border-radius: 5px; margin-bottom: 20px; }
        .success { color: #28a745; font-weight: bold; }
        .error { color: #dc3545; font-weight: bold; }
        .info { color: #17a2b8; font-weight: bold; }
        table { border-collapse: collapse; width: 100%; margin: 20px 0; }
        th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
        th { background-color: #f2f2f2; }
    </style>
</head>
<body>
    <div class='header'>
        <h2>FSA API Script Execution Report</h2>
        <p><strong>Execution Date:</strong> " . date('Y-m-d H:i:s') . "</p>
        
    </div>
    
    <div class='summary'>
        <h3>Execution Summary</h3>
        <table>
            <tr>
                <th>Metric</th>
                <th>Value</th>
            </tr>
            <tr>
                <td>Total Records Processed</td>
                <td class='info'>{$totalRecords}</td>
            </tr>
            <tr>
                <td>Active Records</td>
                <td class='success'>{$activeCount}</td>
            </tr>
            <tr>
                <td>Successfully Inserted</td>
                <td class='success'>{$insertedCount}</td>
            </tr>
            <tr>
                <td>Errors Encountered</td>
                <td class='error'>{$errorCount}</td>
            </tr>
            <tr>
                <td>Execution Time</td>
                <td class='info'>{$executionTime} seconds</td>
            </tr>
        </table>
    </div>
    
    <div>
        <h3>Details</h3>
        <p>This report was automatically generated by the FSA API Script after processing postal code data.</p>
              
        " . ($errorCount > 0 ? "<p class='error'>⚠️ {$errorCount} errors were encountered during processing. Please check the logs for details.</p>" : "<p class='success'>✅ All records were processed successfully!</p>") . "
    </div>
    
    <div style='margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd; color: #6c757d; font-size: 12px;'>
        <p>This is an automated email from the FSA API Script system.</p>
        <p>Generated at: " . date('Y-m-d H:i:s T') . "</p>
    </div>
</body>
</html>";
        
        return $body;
    }
    
    private function generateEmailHeaders() {
        $headers = array();
        $headers[] = 'MIME-Version: 1.0';
        $headers[] = 'Content-type: text/html; charset=UTF-8';
        $headers[] = 'From: ' . $this->fromName . ' <' . $this->fromEmail . '>';
        $headers[] = 'Reply-To: ' . $this->fromEmail;
        $headers[] = 'X-Mailer: PHP/' . phpversion();
        $headers[] = 'X-Priority: 3';
        
        return implode("\r\n", $headers);
    }
    
    private function sendEmail($subject, $body, $headers) {
        try {
            // Use PHP's built-in mail function
            return $this->sendWithBuiltInMail($subject, $body, $headers);
        } catch (Exception $e) {
            $this->logger->logError("Email sending exception: " . $e->getMessage());
            return false;
        }
    }
    
    
    private function sendWithBuiltInMail($subject, $body, $headers) {
        $this->logger->log("Using WordPress mail function to send email...");
        
        // Configure WordPress mail settings
        add_filter('wp_mail_content_type', function() {
            return 'text/html';
        });
        
        $recipients = explode(',', $this->recipients);
        $success = true;
        
        foreach ($recipients as $recipient) {
            $recipient = trim($recipient);
            
            // Use WordPress wp_mail function if available, otherwise fall back to PHP mail
            if (function_exists('wp_mail')) {
                $this->logger->log("Using WordPress wp_mail function...");
                if (!wp_mail($recipient, $subject, $body, $headers)) {
                    $this->logger->logError("Failed to send email via wp_mail to: {$recipient}");
                    $success = false;
                } else {
                    $this->logger->logSuccess("Email sent via wp_mail to: {$recipient}");
                }
            } else {
                $this->logger->log("Using PHP built-in mail function...");
                if (!mail($recipient, $subject, $body, $headers)) {
                    $this->logger->logError("Failed to send email via mail() to: {$recipient}");
                    $success = false;
                } else {
                    $this->logger->logSuccess("Email sent via mail() to: {$recipient}");
                }
            }
        }
        
        return $success;
    }
}

// Initialize logger
$logger = new FSALogger();

// Initialize email notifier
$emailNotifier = new FSAEmailNotifier($logger);

function openCon($dbhost, $dbuser, $dbpass, $db)
{
    global $logger;
    $logger->log("Attempting database connection...");
    try {
        $conn = new mysqli($dbhost, $dbuser, $dbpass, $db);
        if ($conn->connect_error) {
            $logger->logError("Database connection failed: " . $conn->connect_error);
            die("Connect failed: " . $conn->connect_error);
        }
        $logger->logSuccess("Database connection established successfully");
        return $conn;
    } catch (Exception $e) {
        $logger->logError("Database connection exception: " . $e->getMessage());
        die("Connect failed: " . $e->getMessage());
    }
}

function closeCon($conn)
{
    global $logger;
    $logger->log("Closing database connection...");
    $conn->close();
    $logger->logSuccess("Database connection closed");
}

// Main execution starts
$logger->log("Starting main script execution...");

// Variables to track execution results
$executionResults = array(
    'totalRecords' => 0,
    'activeCount' => 0,
    'insertedCount' => 0,
    'errorCount' => 0
);

try {
    $logger->log("Retrieving database environment variables...");
    // $dbHost = getenv('DB_HOST');
    // $dbUser = getenv('DB_USER');
    // $dbPassword = getenv('DB_PASSWORD');
    // $dbName = getenv('DB_NAME');

    global $wpdb;
    $dbHost = $wpdb->dbhost;
    $dbUser = $wpdb->dbuser;
    $dbPassword = $wpdb->dbpassword;
    $dbName = $wpdb->dbname;
    
    $logger->log("Environment variables retrieved:");
    $logger->log("DB_HOST: " . ($dbHost ? 'Set' : 'Not set'));
    $logger->log("DB_USER: " . ($dbUser ? 'Set' : 'Not set'));
    $logger->log("DB_PASSWORD: " . ($dbPassword ? 'Set' : 'Not set'));
    $logger->log("DB_NAME: " . ($dbName ? 'Set' : 'Not set'));
    if (!$dbHost || !$dbUser || !$dbName) {
        $logger->logError("Missing required database environment variables");
        throw new Exception("Missing required database environment variables");
    }
    
    $conn = openCon($dbHost, $dbUser, $dbPassword, $dbName);
    
    $logger->log("Calling getAllLocationRest function...");
    $executionResults = getAllLocationRest('getAllLocation', $conn);
    
} catch (Exception $e) {
    $logger->logError("Script execution failed: " . $e->getMessage());
    $logger->logError("Stack trace: " . $e->getTraceAsString());
} finally {
    if (isset($conn)) {
        closeCon($conn);
    }
    
    // Calculate execution time
    $executionTime = round(microtime(true) - $logger->startTime, 4);
    
    // Send email report
    $logger->log("Sending email report...");
    $emailNotifier->sendProcessingReport(
        $executionResults['totalRecords'],
        $executionResults['activeCount'],
        $executionResults['insertedCount'],
        $executionResults['errorCount'],
        $executionTime
    );
    
    $logger->finish();
}

// Function to delete all rows from table in PHP?
function deleteTableData($tablename, $conn)
{
    global $logger;
    $logger->logDatabase("DELETE", "Attempting to delete all data from table");
    
    $sql = "DELETE FROM $tablename";
   
    
    try {
        $sql1 = $conn->query($sql);
        if ($sql1) {
            $affectedRows = $conn->affected_rows;
            $logger->logSuccess("Database table  successfully cleared. Affected rows: {$affectedRows}");
            return $sql1;
        } else {
            $logger->logError("Error clearing database table : " . $conn->error);
            return false;
        }
    } catch (Exception $e) {
        $logger->logError("Exception while clearing table : " . $e->getMessage());
        return false;
    }
}

function getAllLocationRest($quertPost, $conn)
{
    global $logger;
    $logger->logAPI("getAllLocationRest", "Starting with query parameter: {$quertPost}");
    
    $_POST['query'] = $quertPost;
    $logger->log("Including api_data file...");
    
    try {
        include 'api_data.php';
        $logger->logSuccess("api_data included successfully");
    } catch (Exception $e) {
        $logger->logError("Failed to include api_data: " . $e->getMessage());
        return array(
            'totalRecords' => 0,
            'activeCount' => 0,
            'insertedCount' => 0,
            'errorCount' => 0
        );
    }
    
    $logger->log("Processing API response data...");
    
    $fsa_result = json_decode($responseData, true);
    
    if (json_last_error() !== JSON_ERROR_NONE) {
        $logger->logError("JSON decode error: " . json_last_error_msg());
        return array(
            'totalRecords' => 0,
            'activeCount' => 0,
            'insertedCount' => 0,
            'errorCount' => 0
        );
    }
    
    $logger->logAPI("Response", "Total records received: " . count($fsa_result));
    
    if (!empty($fsa_result)) {
        $logger->log("Clearing existing postal code data...");
        deleteTableData('fsa_cities', $conn);
    }
    
    $activeCount = 0;
    $insertedCount = 0;
    $errorCount = 0;
    
    foreach ($fsa_result as $index => $response) {
       
        
        if ($response['isActive']) {
            $activeCount++;
            $query = insertData($response['fsa'], $response['city'], $response['province'], 'chip_post');
            
            try {
                $sql2 = $conn->query($query);
                if ($sql2) {
                    $insertedCount++;
                  
                } else {
                    $errorCount++;
                    $logger->logError("Failed to insert record {$index}:  FSA: {$response['fsa']}, City: {$response['city']}, Province: {$response['province']} - " . $conn->error);
                }       
            } catch (Exception $e) {
                $errorCount++;
                $logger->logError("Exception inserting record {$index}: " . $e->getMessage());
            }
        }
    }
    
        $logger->logSuccess("Data processing completed:");
        $logger->log("  - Total records processed: " . count($fsa_result));
        $logger->log("  - Active records: {$activeCount}");
        $logger->log("  - Successfully inserted: {$insertedCount}");
        $logger->log("  - Errors encountered: {$errorCount}");
    
    // Return execution results for email reporting
    return array(
        'totalRecords' => count($fsa_result),
        'activeCount' => $activeCount,
        'insertedCount' => $insertedCount,
        'errorCount' => $errorCount
    );
}

function insertData($fsa, $city, $province, $querytype)
{
    global $logger;
        
    if ($querytype == 'chip_post') {
        $query = 'INSERT INTO fsa_cities (postal_code, city, province) VALUES ("' . $fsa . '", "' . $city . '", "' . $province . '")';
      
    } else {
        $logger->logError("Unknown query type: {$querytype}");
        return false;
    }
   
    return $query;
}


