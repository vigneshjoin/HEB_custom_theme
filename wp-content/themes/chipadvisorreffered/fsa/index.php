<?php
function OpenCon($dbhost, $dbuser, $dbpass, $db)
{
    try {
        $conn = new mysqli($dbhost, $dbuser, $dbpass, $db);
        if ($conn->connect_error) {
            throw new Exception(date('Y-m-d H:i:s') . " - Connection failed: " . $conn->connect_error);
        }
        return $conn;
    } catch (Exception $e) {
        echo date('Y-m-d H:i:s') . " - Error in OpenCon: " . $e->getMessage();
        exit;
    }
}

function CloseCon($conn)
{
    try {
        $conn->close();
    } catch (Exception $e) {
        echo date('Y-m-d H:i:s') . " - Error in CloseCon: " . $e->getMessage();
    }
}

$conn = OpenCon('localhost', 'chipadvisor_live', 'B@r(L^2DI!u3', 'chipadvisor_live');

try {
    getAllLocationRest('getAllLocation', $conn);
} catch (Exception $e) {
    echo date('Y-m-d H:i:s') . " - Error in main execution: " . $e->getMessage();
}

function DeleteTabeData($tablename, $conn)
{
    try {
        $sql = "DELETE FROM $tablename";
        $sql1 = $conn->query($sql);
        if ($sql1) {
            echo date('Y-m-d H:i:s') . " - Database was successfully dropped<br>";
        } else {
            throw new Exception(date('Y-m-d H:i:s') . " - Error dropping database: " . $conn->error);
        }
        return $sql1;
    } catch (Exception $e) {
        echo date('Y-m-d H:i:s') . " - Error in DeleteTabeData: " . $e->getMessage();
    }
}

function getAllLocationRest($quertPost, $conn)
{
    try {
        $_POST['query'] = $quertPost;
        include('api_data.php');

        $count = 0;
        $fsa_result = json_decode($responseData, true);

        if (!empty($fsa_result)) {
            DeleteTabeData('fsa_cities', $conn);
        }

        foreach ($fsa_result as $response) {
            if ($response['isActive'] == true) {
                $count++;
                $query = InsertData($response['fsa'], $response['city'], $response['province'], 'chip_post', $count);
                $sql2 = $conn->query($query);
                if (!$sql2) {
                    throw new Exception(date('Y-m-d H:i:s') . " - Error inserting data: " . $conn->error);
                }
            }
        }

        $sql = "SELECT count(postal_code) as total FROM `fsa_cities`";
        $result = $conn->query($sql);
        if (!$result) {
            throw new Exception(date('Y-m-d H:i:s') . " - Error fetching count: " . $conn->error);
        }

        $row = $result->fetch_array();
        if ($row['total'] > 0) {
            $subject = "FSA www.hebadvisor.ca Status - Success";
            $message = "Total rows inserted: " . $row['total'];
            mail("dev.admin@iquanti.com", $subject, $message);
        } else {
            $subject = "FSA www.hebadvisor.ca Status - Fail";
            $message = "Total rows inserted: " . $row['total'];
            mail("dev.admin@iquanti.com", $subject, $message);
        }
    } catch (Exception $e) {
        echo date('Y-m-d H:i:s') . " - Error in getAllLocationRest: " . $e->getMessage();
    }
}

function InsertData($fsa, $city, $province, $querytype, $count)
{
    try {
        if ($querytype == 'chip_post') {
            $query = 'INSERT INTO fsa_cities (postal_code, City, province) VALUES ("' . $fsa . '", "' . $city . '", "' . $province . '")';
        }
        return $query;
    } catch (Exception $e) {
        echo date('Y-m-d H:i:s') . " - Error in InsertData: " . $e->getMessage();
    }
}

CloseCon($conn);

