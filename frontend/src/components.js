import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Upload, 
  Settings, 
  ChevronDown, 
  ChevronRight, 
  Plus, 
  X, 
  Download,
  Menu,
  User,
  Flag
} from 'lucide-react';

// Header Component
export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 via-green-400 to-yellow-400 rounded-full flex items-center justify-center">
              <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center">
                <div className="w-3 h-3 bg-gradient-to-br from-blue-500 via-green-400 to-yellow-400 rounded-full"></div>
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold text-gray-900">SmartCut.Pro</span>
              <span className="text-xs text-gray-500">Оптимизированные схемы раскроя</span>
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <motion.div
              className="bg-green-500 text-white px-4 py-2 rounded-lg font-medium flex items-center space-x-2"
            >
              <div className="w-2 h-2 bg-white rounded-full"></div>
              <span>Все функции БЕСПЛАТНО</span>
            </motion.div>
            <button className="text-blue-600 hover:text-blue-700 flex items-center space-x-1">
              <span>Вход</span>
              <User className="w-4 h-4" />
            </button>
            <button className="flex items-center space-x-1">
              <Flag className="w-4 h-4" />
              <span className="text-sm">RU</span>
            </button>
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 hover:bg-gray-100 rounded-lg"
            >
              <Menu className="w-5 h-5" />
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
};

// Notification Banner
export const NotificationBanner = ({ onClose }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6 relative"
    >
      <button
        onClick={onClose}
        className="absolute top-2 right-2 text-gray-400 hover:text-gray-600"
      >
        <X className="w-5 h-5" />
      </button>
      <div className="text-blue-900 text-sm">
        <p className="font-semibold mb-2 text-green-700">🎉 Все PRO функции теперь БЕСПЛАТНЫ! | 2025</p>
        <ul className="space-y-1 text-xs">
          <li>✅ Приоритет заготовок — назначайте порядок использования заготовок</li>
          <li>✅ Поле "Материалы" — один расчет для разных типов материалов</li>
          <li>✅ Полезный остаток — настройка остатков, пригодных для будущих работ</li>
          <li>✅ Расширенный алгоритм — улучшенные схемы раскроя</li>
          <li>✅ Безлимитные расчеты — без ограничений по количеству</li>
          <li>✅ Экспорт результатов — сохранение схем в различных форматах</li>
        </ul>
      </div>
    </motion.div>
  );
};

// Collapsible Section Component
export const CollapsibleSection = ({ title, children, defaultOpen = true, info }) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="bg-white rounded-lg border border-gray-200 mb-4">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-4 text-left hover:bg-gray-50 transition-colors"
      >
        <div className="flex items-center space-x-2">
          {isOpen ? (
            <ChevronDown className="w-4 h-4 text-gray-600" />
          ) : (
            <ChevronRight className="w-4 h-4 text-gray-600" />
          )}
          <span className="font-medium text-gray-900">{title}</span>
        </div>
        {info && (
          <div className="text-xs text-gray-500">{info}</div>
        )}
      </button>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="px-4 pb-4"
        >
          {children}
        </motion.div>
      )}
    </div>
  );
};

// Tab Component
export const TabSection = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { id: 'import', label: 'Импорт', icon: Upload },
    { id: 'settings', label: 'Настройки', icon: Settings },
    { id: 'materials', label: 'Материалы', icon: () => <div className="w-4 h-4 bg-current rounded-sm"></div> },
    { id: 'export', label: 'Экспорт', icon: Download }
  ];

  return (
    <div className="mb-6">
      <div className="flex flex-wrap gap-1 mb-4">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <motion.button
              key={tab.id}
              whileHover={{ scale: 1.02 }}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg border transition-colors ${
                activeTab === tab.id
                  ? 'bg-blue-50 text-blue-700 border-blue-200'
                  : 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};

// Data Table Component
export const DataTable = ({ 
  title, 
  columns, 
  data, 
  onAddRow, 
  onDeleteRow, 
  downloadButton = false,
  addButtonText = "ДОБАВИТЬ ЗАГОТОВКУ"
}) => {
  return (
    <CollapsibleSection 
      title={`${title}:`}
      info={downloadButton && <Download className="w-4 h-4" />}
    >
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-blue-100 text-blue-900 text-sm">
              {columns.map((col, index) => (
                <th key={index} className="px-4 py-2 text-left font-medium">
                  {col.label}
                  {col.required && <span className="text-green-500">*</span>}
                </th>
              ))}
              <th className="px-4 py-2 w-12"></th>
            </tr>
          </thead>
          <tbody>
            {data.map((row, rowIndex) => (
              <tr key={rowIndex} className={rowIndex % 2 === 0 ? 'bg-blue-50' : 'bg-white'}>
                {columns.map((col, colIndex) => (
                  <td key={colIndex} className="px-4 py-2">
                    <input
                      type={col.type || 'text'}
                      value={row[col.key]}
                      className="w-full border-none bg-transparent text-sm focus:outline-none focus:ring-1 focus:ring-blue-300 rounded px-2 py-1"
                      placeholder={col.placeholder}
                    />
                  </td>
                ))}
                <td className="px-4 py-2">
                  <button
                    onClick={() => onDeleteRow(rowIndex)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <div className="flex space-x-2 mt-4">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onAddRow}
          className="flex-1 bg-blue-600 text-white px-4 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>{addButtonText}</span>
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="px-4 py-3 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-colors"
        >
          <Settings className="w-4 h-4" />
        </motion.button>
      </div>
    </CollapsibleSection>
  );
};

// Tab Content Component
export const TabContent = ({ activeTab }) => {
  switch (activeTab) {
    case 'import':
      return (
        <div className="bg-white rounded-lg border border-gray-200 p-6 mb-4">
          <h3 className="text-lg font-semibold mb-4">Импорт данных</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Загрузить файл заготовок:</label>
              <input 
                type="file" 
                accept=".csv,.xlsx,.txt"
                className="w-full p-2 border border-gray-300 rounded-lg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Загрузить файл отрезков:</label>
              <input 
                type="file" 
                accept=".csv,.xlsx,.txt"
                className="w-full p-2 border border-gray-300 rounded-lg"
              />
            </div>
            <p className="text-sm text-gray-600">Поддерживаемые форматы: CSV, XLSX, TXT</p>
          </div>
        </div>
      );
    
    case 'settings':
      return (
        <div className="bg-white rounded-lg border border-gray-200 p-6 mb-4">
          <h3 className="text-lg font-semibold mb-4">Настройки раскроя</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Толщина пропила (kerf):</label>
              <input type="number" defaultValue="3" className="w-full p-2 border border-gray-300 rounded-lg" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Минимальный остаток:</label>
              <input type="number" defaultValue="100" className="w-full p-2 border border-gray-300 rounded-lg" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Алгоритм оптимизации:</label>
              <select className="w-full p-2 border border-gray-300 rounded-lg">
                <option>Максимальное использование</option>
                <option>Минимум отходов</option>
                <option>Минимум заготовок</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Приоритет остатков:</label>
              <input type="checkbox" className="mr-2" />
              <span className="text-sm">Сохранять полезные остатки</span>
            </div>
          </div>
        </div>
      );
    
    case 'materials':
      return (
        <div className="bg-white rounded-lg border border-gray-200 p-6 mb-4">
          <h3 className="text-lg font-semibold mb-4">Управление материалами</h3>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Тип материала:</label>
                <select className="w-full p-2 border border-gray-300 rounded-lg">
                  <option>Доска</option>
                  <option>Профиль</option>
                  <option>Труба</option>
                  <option>Лист</option>
                  <option>Другое</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Стоимость за метр:</label>
                <input type="number" placeholder="0" className="w-full p-2 border border-gray-300 rounded-lg" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Единица измерения:</label>
                <select className="w-full p-2 border border-gray-300 rounded-lg">
                  <option>мм</option>
                  <option>см</option>
                  <option>м</option>
                </select>
              </div>
            </div>
            <div className="bg-green-50 p-4 rounded-lg">
              <p className="text-sm text-green-700">💰 Экономия материалов: функция автоматически рассчитает стоимость и покажет экономию!</p>
            </div>
          </div>
        </div>
      );
    
    case 'export':
      return (
        <div className="bg-white rounded-lg border border-gray-200 p-6 mb-4">
          <h3 className="text-lg font-semibold mb-4">Экспорт результатов</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <h4 className="font-medium">Форматы экспорта:</h4>
              <label className="flex items-center space-x-2">
                <input type="checkbox" defaultChecked />
                <span>PDF схема раскроя</span>
              </label>
              <label className="flex items-center space-x-2">
                <input type="checkbox" defaultChecked />
                <span>Excel таблица</span>
              </label>
              <label className="flex items-center space-x-2">
                <input type="checkbox" />
                <span>CSV файл</span>
              </label>
              <label className="flex items-center space-x-2">
                <input type="checkbox" />
                <span>DXF чертеж</span>
              </label>
            </div>
            <div className="space-y-3">
              <h4 className="font-medium">Дополнительные опции:</h4>
              <label className="flex items-center space-x-2">
                <input type="checkbox" defaultChecked />
                <span>Показать размеры</span>
              </label>
              <label className="flex items-center space-x-2">
                <input type="checkbox" />
                <span>Включить остатки</span>
              </label>
              <label className="flex items-center space-x-2">
                <input type="checkbox" />
                <span>Добавить примечания</span>
              </label>
            </div>
          </div>
        </div>
      );
    
    default:
      return null;
  }
};
export const CalculateButton = () => {
  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="w-full bg-green-500 text-white px-6 py-4 rounded-lg font-bold text-lg hover:bg-green-600 transition-colors flex items-center justify-center space-x-2"
    >
      <span>РАСКРОЙ</span>
      <div className="w-6 h-6 bg-white bg-opacity-20 rounded flex items-center justify-center">
        <div className="w-3 h-3 bg-white rounded"></div>
      </div>
    </motion.button>
  );
};

// FAQ Section Component
export const FAQSection = () => {
  const [openFAQ, setOpenFAQ] = useState(0);

  const faqs = [
    {
      question: "Что делает этот калькулятор?",
      answer: "SmartCut.Pro – это удобный онлайн калькулятор для оптимального линейного раскроя материалов. Наш алгоритм помогает сократить отходы и максимально эффективно использовать заготовки, обеспечивая точность и экономию. Просто укажите размеры исходных изделий и необходимых деталей – система мгновенно рассчитает наилучшую схему раскроя."
    },
    {
      question: "Все функции действительно бесплатны?",
      answer: "Да! Все PRO функции теперь доступны БЕСПЛАТНО и навсегда: расширенный алгоритм оптимизации, безлимитные расчеты, экспорт в PDF/Excel/DXF, 3D визуализация, расчет стоимости материалов, приоритеты заготовок, работа с разными типами материалов и многое другое!"
    },
    {
      question: "Как использовать калькулятор?",
      answer: "1) Добавьте ваши заготовки с размерами и количеством в таблицу 'Заготовки/Склад' 2) Укажите необходимые отрезки в таблице 'Отрезки' 3) Настройте параметры во вкладке 'Настройки' при необходимости 4) Нажмите 'РАСКРОЙ' для получения оптимальной схемы 5) Экспортируйте результат в удобном формате"
    },
    {
      question: "Какие материалы поддерживаются?",
      answer: "Калькулятор подходит для любых линейных материалов: доски, брусы, трубы, профили, ткани, пластик, металл и многое другое. Во вкладке 'Материалы' вы можете настроить тип материала, стоимость и единицы измерения."
    },
    {
      question: "Можно ли сохранить результаты?",
      answer: "Конечно! Используйте функцию экспорта для сохранения схем раскроя в форматах PDF (с чертежами), Excel (таблицы), CSV (данные), DXF (для CAD программ). Все форматы экспорта доступны бесплатно!"
    }
  ];

  return (
    <div className="bg-gray-50 py-12 mt-12">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-2xl font-bold text-center text-gray-900 mb-8">
          Часто задаваемые вопросы
        </h2>
        
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={false}
              className="bg-white rounded-lg shadow-sm border border-gray-200"
            >
              <button
                onClick={() => setOpenFAQ(openFAQ === index ? -1 : index)}
                className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors rounded-lg"
              >
                <span className="font-medium text-gray-900">{faq.question}</span>
                {openFAQ === index ? (
                  <ChevronDown className="w-5 h-5 text-gray-600" />
                ) : (
                  <ChevronRight className="w-5 h-5 text-gray-600" />
                )}
              </button>
              
              {openFAQ === index && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="px-6 pb-4"
                >
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {faq.answer}
                  </p>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Main SmartCut Application Component
export const SmartCutApp = () => {
  const [showNotification, setShowNotification] = useState(true);
  const [activeTab, setActiveTab] = useState('import');
  
  // Mock data for workpieces
  const [workpieces, setWorkpieces] = useState([
    { length: "6000", quantity: "∞", name: "", priority: "0" },
    { length: "", quantity: "∞", name: "", priority: "0" }
  ]);

  // Mock data for cuts
  const [cuts, setCuts] = useState([
    { length: "2520", quantity: "7", name: "" },
    { length: "1900", quantity: "5", name: "" },
    { length: "1180", quantity: "10", name: "" },
    { length: "", quantity: "", name: "" }
  ]);

  const workpieceColumns = [
    { key: 'index', label: '№', type: 'text' },
    { key: 'length', label: 'ДЛИНА ЗАГОТОВКИ', type: 'number', required: true },
    { key: 'quantity', label: 'КОЛИЧЕСТВО', type: 'text' },
    { key: 'name', label: 'НАЗВАНИЕ', type: 'text' },
    { key: 'priority', label: 'ПРИОРИТЕТ', type: 'number' }
  ];

  const cutColumns = [
    { key: 'index', label: '№', type: 'text' },
    { key: 'length', label: 'ДЛИНА ОТРЕЗКА', type: 'number' },
    { key: 'quantity', label: 'КОЛИЧЕСТВО', type: 'number' },
    { key: 'name', label: 'НАЗВАНИЕ', type: 'text', required: true }
  ];

  const addWorkpiece = () => {
    setWorkpieces([...workpieces, { length: "", quantity: "∞", name: "", priority: "0" }]);
  };

  const deleteWorkpiece = (index) => {
    setWorkpieces(workpieces.filter((_, i) => i !== index));
  };

  const addCut = () => {
    setCuts([...cuts, { length: "", quantity: "", name: "" }]);
  };

  const deleteCut = (index) => {
    setCuts(cuts.filter((_, i) => i !== index));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Калькулятор оптимального раскроя
          </h1>
          <p className="text-lg text-gray-600 mb-2">
            Оптимизируйте использование материалов и сокращайте отходы
          </p>
          <p className="text-green-600 font-semibold">
            🎉 Все PRO функции теперь БЕСПЛАТНЫ навсегда!
          </p>
        </motion.div>

        {/* Notification Banner */}
        {showNotification && (
          <NotificationBanner onClose={() => setShowNotification(false)} />
        )}

        {/* How to use section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <h2 className="text-lg font-semibold text-blue-600 mb-4">
            Как пользоваться? (видео)
          </h2>
        </motion.div>

        {/* Tab Section */}
        <TabSection activeTab={activeTab} setActiveTab={setActiveTab} />

        {/* Tab Content */}
        <TabContent activeTab={activeTab} />

        {/* Workpieces Table */}
        <DataTable
          title="Заготовки / Склад"
          columns={workpieceColumns}
          data={workpieces.map((item, index) => ({ ...item, index: index + 1 }))}
          onAddRow={addWorkpiece}
          onDeleteRow={deleteWorkpiece}
          downloadButton={true}
          addButtonText="ДОБАВИТЬ ЗАГОТОВКУ"
        />

        {/* Cuts Table */}
        <CollapsibleSection 
          title="Отрезки:"
          info={<Download className="w-4 h-4" />}
        >
          <div className="text-xs text-gray-500 mb-4 bg-gray-50 p-3 rounded">
            Если у Вас большой список отрезков, используйте раздел "Импорт" для ввода данных.
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-blue-100 text-blue-900 text-sm">
                  <th className="px-4 py-2 text-left font-medium">№</th>
                  <th className="px-4 py-2 text-left font-medium">ДЛИНА ОТРЕЗКА</th>
                  <th className="px-4 py-2 text-left font-medium">КОЛИЧЕСТВО</th>
                  <th className="px-4 py-2 text-left font-medium">
                    НАЗВАНИЕ<span className="text-green-500">*</span>
                  </th>
                  <th className="px-4 py-2 w-12"></th>
                </tr>
              </thead>
              <tbody>
                {cuts.map((item, rowIndex) => (
                  <tr key={rowIndex} className={rowIndex % 2 === 0 ? 'bg-blue-50' : 'bg-white'}>
                    <td className="px-4 py-2">
                      <span className="text-sm">{rowIndex + 1}</span>
                    </td>
                    <td className="px-4 py-2">
                      <input
                        type="number"
                        value={item.length}
                        className="w-full border-none bg-transparent text-sm focus:outline-none focus:ring-1 focus:ring-blue-300 rounded px-2 py-1"
                        placeholder=""
                      />
                    </td>
                    <td className="px-4 py-2">
                      <input
                        type="number"
                        value={item.quantity}
                        className="w-full border-none bg-transparent text-sm focus:outline-none focus:ring-1 focus:ring-blue-300 rounded px-2 py-1"
                        placeholder=""
                      />
                    </td>
                    <td className="px-4 py-2">
                      <input
                        type="text"
                        value={item.name}
                        className="w-full border-none bg-transparent text-sm focus:outline-none focus:ring-1 focus:ring-blue-300 rounded px-2 py-1"
                        placeholder=""
                      />
                    </td>
                    <td className="px-4 py-2">
                      <button
                        onClick={() => deleteCut(rowIndex)}
                        className="text-red-500 hover:text-red-700"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          <div className="flex space-x-2 mt-4">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={addCut}
              className="flex-1 bg-blue-600 text-white px-4 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2"
            >
              <Plus className="w-4 h-4" />
              <span>ДОБАВИТЬ ОТРЕЗОК</span>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="px-4 py-3 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-colors"
            >
              <Settings className="w-4 h-4" />
            </motion.button>
          </div>
        </CollapsibleSection>

        {/* Calculate Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-8 space-y-4"
        >
          <CalculateButton />
          
          {/* Additional Free Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <motion.button
              whileHover={{ scale: 1.02 }}
              className="bg-blue-100 text-blue-700 px-4 py-3 rounded-lg font-medium hover:bg-blue-200 transition-colors flex items-center justify-center space-x-2"
            >
              <Download className="w-4 h-4" />
              <span>ЭКСПОРТ PDF</span>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              className="bg-purple-100 text-purple-700 px-4 py-3 rounded-lg font-medium hover:bg-purple-200 transition-colors flex items-center justify-center space-x-2"
            >
              <div className="w-4 h-4 bg-current rounded-sm"></div>
              <span>3D ВИЗУАЛИЗАЦИЯ</span>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              className="bg-orange-100 text-orange-700 px-4 py-3 rounded-lg font-medium hover:bg-orange-200 transition-colors flex items-center justify-center space-x-2"
            >
              <div className="w-4 h-4 bg-current rounded-full"></div>
              <span>РАСЧЕТ СТОИМОСТИ</span>
            </motion.button>
          </div>
        </motion.div>
      </main>

      {/* FAQ Section */}
      <FAQSection />

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-8 mt-12">
        <div className="max-w-4xl mx-auto px-4 text-center text-gray-600">
          <p>&copy; 2025 SmartCut.Pro - Калькулятор оптимального раскроя материалов</p>
          <p className="text-sm mt-2 text-green-600">✨ Все функции доступны БЕСПЛАТНО и без ограничений!</p>
        </div>
      </footer>
    </div>
  );
};