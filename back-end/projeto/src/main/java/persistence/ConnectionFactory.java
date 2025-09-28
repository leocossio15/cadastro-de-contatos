package persistence;

import java.io.IOException;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;
import java.util.Properties;

//Classe utilitária para criar a conexão com o banco de dados SQL Server
public class ConnectionFactory {

	public static Connection getConnection() {
		try {
			Properties prop = getProperties();
			String url = prop.getProperty("spring.datasource.url");
			String usuario = prop.getProperty("spring.datasource.username");
			String senha = prop.getProperty("spring.datasource.password");
			return DriverManager.getConnection(url,usuario,senha);
		}catch (IOException | SQLException e) {
			throw new RuntimeException(e);
		}
		
	}

	private static Properties getProperties() throws IOException {
		Properties prop = new Properties();
		String caminho = "/application.properties";
		prop.load(ConnectionFactory.class.getResourceAsStream(caminho));
		return prop;
	}
}
